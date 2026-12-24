import { useState } from 'react';
import { toast } from 'sonner';

import { login } from '../../services/auth.service';
import { ACCESS_TOKEN } from '../../utils/constants';
import useAuthStore from '../../stores/auth.store';

const Login = () => {
  const setUser = useAuthStore((state) => state.setUser);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();

    try {
      if (!username.trim()) throw new Error('username is empty');
      if (!password.trim()) throw new Error('password is empty');

      setIsSubmitting(true);
      const res = await login({ username, password });
      const { token, user } = res.data;
      localStorage.setItem(ACCESS_TOKEN, token);
      setUser(user);

      toast.success('login successful');
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <section className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <div className="mb-7">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-sky-600">Welcome</p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Sign in</h1>
          <p className="mt-2 text-sm text-slate-500">Sign in to continue to the starter app.</p>
        </div>

        <div className="mb-6 rounded-lg border border-sky-100 bg-sky-50 px-3 py-2.5 text-sm text-sky-800">
          You can use any username or password to simulate the login.
        </div>

        <form className="flex flex-col gap-4" onSubmit={submit}>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
            Username
            <input
              className="rounded-md border border-slate-300 px-3 py-2.5 font-normal outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              placeholder="Enter your username"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
            Password
            <input
              className="rounded-md border border-slate-300 px-3 py-2.5 font-normal outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          <button
            className="mt-1 rounded-md bg-sky-600 px-3 py-2.5 font-semibold text-white transition hover:bg-sky-700 active:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Login'}
          </button>
        </form>
      </section>
    </main>
  );
};

export default Login;
