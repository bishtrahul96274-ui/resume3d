import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-24">
      <div className="glass max-w-xl rounded-[2rem] p-10 text-center">
        <div className="text-7xl font-semibold text-primary">404</div>
        <h1 className="mt-4 text-3xl font-semibold">Page not found</h1>
        <p className="mt-4 text-slate-400">The route you requested does not exist. Return home and explore the experience.</p>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 font-semibold text-white">Go Home</Link>
      </div>
    </main>
  );
}
