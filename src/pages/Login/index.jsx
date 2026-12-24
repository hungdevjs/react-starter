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
    <main className="flex min-h-screen items-center justify-center bg-[#0b0f14] p-4 text-slate-100">
      <section className="w-full max-w-xs">
        <div className="mb-6 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">Stockroom</p>
          <h1 className="text-2xl font-bold text-slate-100">Sign in</h1>
          <p className="mt-2 text-sm text-slate-400">Use any username or password to simulate login.</p>
        </div>

        <form className="flex flex-col gap-3" onSubmit={submit}>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-300">
            Username
            <input
              className="border border-slate-700 bg-slate-900 px-3 py-2 font-normal text-slate-100 outline-none placeholder:text-slate-500 focus:border-emerald-500"
              placeholder="Username"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-300">
            Password
            <input
              className="border border-slate-700 bg-slate-900 px-3 py-2 font-normal text-slate-100 outline-none placeholder:text-slate-500 focus:border-emerald-500"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          <button
            className="mt-1 bg-emerald-500 px-3 py-2 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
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
