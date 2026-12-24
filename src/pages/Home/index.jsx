import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';

import { getStocks } from '../../services/stock.service';
import { ACCESS_TOKEN } from '../../utils/constants';
import useAuthStore from '../../stores/auth.store';

const Home = () => {
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('name');
  const [order, setOrder] = useState('asc');

  const stocksQuery = useQuery({
    queryKey: ['stocks', { page, limit, search, sort, order }],
    queryFn: () => getStocks({ page, limit, search, sort, order }),
    placeholderData: (previousData) => previousData,
  });

  if (stocksQuery.isPending) {
    return <main className="flex min-h-screen items-center justify-center bg-[#0b0f14] text-sm text-slate-400">Loading stocks…</main>;
  }

  if (stocksQuery.isError) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#0b0f14] text-sm">
        <p className="text-red-400">{stocksQuery.error.message}</p>
        <button className="text-emerald-400 hover:underline" onClick={() => stocksQuery.refetch()}>
          Try again
        </button>
      </main>
    );
  }

  const { data: stocks, pagination } = stocksQuery.data.data;
  const total = pagination.total;
  const totalPages = pagination.totalPages;

  const submitSearch = (event) => {
    event.preventDefault();
    setSearch(searchInput.trim());
    setPage(1);
  };

  const sortBy = (column) => {
    if (sort === column) setOrder(order === 'asc' ? 'desc' : 'asc');
    else {
      setSort(column);
      setOrder('asc');
    }
    setPage(1);
  };

  return (
    <main className="h-dvh overflow-hidden bg-[#0b0f14] text-slate-100">
      <div className="mx-auto flex h-full w-full max-w-5xl flex-col overflow-hidden px-4 py-5 sm:px-6">
        <header className="mb-5 flex shrink-0 items-end justify-between border-b border-slate-800 pb-5">
          <div>
            <p className="mb-2 text-xs font-medium text-emerald-400">Market overview</p>
            <h1 className="text-3xl font-semibold tracking-tight">Stocks</h1>
          </div>
          <div className="flex items-center gap-4">
            {user && (
              <span className="hidden border-r border-slate-700 pr-4 text-sm text-slate-300 sm:inline">
                {user.username}
              </span>
            )}
            <span className="hidden text-sm text-slate-500 sm:block">Live market watchlist</span>
            <button
              className="border border-slate-700 px-3 py-2 text-sm text-slate-300 transition hover:border-slate-500 hover:bg-slate-900 hover:text-white"
              onClick={() => {
                localStorage.removeItem(ACCESS_TOKEN);
                setUser(null);
              }}>
              Log out
            </button>
          </div>
        </header>

        <section className="flex min-h-0 flex-1 flex-col">
          <div className="mb-4 flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-slate-100">Market watch</h2>
              <p className="mt-1 text-xs text-slate-500">{total.toLocaleString()} listed companies</p>
            </div>
            <form className="flex gap-2" onSubmit={submitSearch}>
              <input
                className="min-w-0 border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-emerald-500"
                aria-label="Search stocks"
                placeholder="Search stocks"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
              />
              <button
                className="bg-emerald-500 px-3 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-400"
                type="submit">
                Search
              </button>
            </form>
          </div>

          {stocks.length === 0 ? (
            <p className="py-16 text-center text-sm text-slate-400">No stocks found.</p>
          ) : (
            <div
              className={`min-h-0 flex-1 overflow-auto border border-slate-800 bg-[#10161d] transition-opacity ${
                stocksQuery.isFetching ? 'opacity-60' : 'opacity-100'
              }`}
              aria-busy={stocksQuery.isFetching}>
              <table className="w-full border-collapse text-left text-sm">
                <thead className="sticky top-0 z-10 bg-slate-900 text-[11px] uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">
                      <button className="flex items-center gap-2 hover:text-slate-200" onClick={() => sortBy('name')}>
                        Company <span>{sort === 'name' ? (order === 'asc' ? '↑' : '↓') : '↕'}</span>
                      </button>
                    </th>
                    <th className="px-4 py-3 font-medium">Symbol</th>
                    <th className="px-4 py-3 font-medium">
                      <button className="flex items-center gap-2 hover:text-slate-200" onClick={() => sortBy('price')}>
                        Price <span>{sort === 'price' ? (order === 'asc' ? '↑' : '↓') : '↕'}</span>
                      </button>
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 font-medium">
                      <button
                        className="flex items-center gap-2 hover:text-slate-200"
                        onClick={() => sortBy('24hChange')}>
                        24h change <span>{sort === '24hChange' ? (order === 'asc' ? '↑' : '↓') : '↕'}</span>
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {stocks.map((stock, index) => (
                    <tr
                      className="border-t border-slate-800/80 transition hover:bg-slate-800/30"
                      key={stock.symbol ?? stock.ticker ?? index}>
                      <td className="px-4 py-3">
                        <div className="flex min-w-40 items-center gap-3">
                          {stock.iconUrl ? (
                            <img
                              className="h-9 w-9 border border-slate-700 bg-white object-contain p-1"
                              src={stock.iconUrl}
                              alt={`${stock.name} logo`}
                              loading="lazy"
                              onError={(event) => {
                                event.currentTarget.style.display = 'none';
                              }}
                            />
                          ) : (
                            <span className="grid h-9 w-9 place-items-center bg-slate-800 text-xs font-semibold text-slate-300">
                              {(stock.symbol ?? stock.name ?? '?').charAt(0).toUpperCase()}
                            </span>
                          )}
                          <span className="font-medium text-slate-100">{stock.name || '—'}</span>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-400">
                        {stock.symbol ?? stock.ticker ?? '—'}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-medium tabular-nums text-slate-200">
                        {stock.priceInUSD == null
                          ? '—'
                          : new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(
                              stock.priceInUSD
                            )}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 tabular-nums">
                        {stock['24hChangeInPercentage'] == null ? (
                          '—'
                        ) : (
                          <span
                            className={
                              stock['24hChangeInPercentage'] > 0
                                ? 'text-emerald-400'
                                : stock['24hChangeInPercentage'] < 0
                                  ? 'text-red-400'
                                  : 'text-slate-400'
                            }>
                            {stock['24hChangeInPercentage'] > 0 ? '+' : ''}
                            {stock['24hChangeInPercentage']}%
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <footer className="mt-4 flex shrink-0 flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex items-center gap-2">
              Rows
              <select
                className="border border-slate-700 bg-slate-900 px-2 py-1 text-slate-300 outline-none focus:border-emerald-500"
                value={limit}
                onChange={(event) => {
                  setLimit(Number(event.target.value));
                  setPage(1);
                }}>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </label>
            <div className="flex items-center gap-3">
              {stocksQuery.isFetching && <span className="text-xs text-emerald-400">Updating…</span>}
              <span>
                Page {page} of {totalPages}
              </span>
              <button
                className="border border-slate-700 px-2 py-1 text-slate-300 hover:bg-slate-800 disabled:opacity-40"
                disabled={page <= 1 || stocksQuery.isFetching}
                onClick={() => setPage((current) => current - 1)}
                aria-label="Previous page">
                ←
              </button>
              <button
                className="border border-slate-700 px-2 py-1 text-slate-300 hover:bg-slate-800 disabled:opacity-40"
                disabled={page >= totalPages || stocksQuery.isFetching}
                onClick={() => setPage((current) => current + 1)}
                aria-label="Next page">
                →
              </button>
            </div>
          </footer>
        </section>
      </div>
    </main>
  );
};

export default Home;
