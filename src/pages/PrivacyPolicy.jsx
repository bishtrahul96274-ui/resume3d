import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  return (
    <main className="px-4 py-24 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-panel/70 p-8 shadow-neon backdrop-blur-xl">
        <h1 className="text-3xl font-semibold">Privacy Policy</h1>
        <p className="mt-4 text-slate-400">This portfolio website uses a simple contact form and does not store personal data beyond what is submitted through the form. Messages are processed through EmailJS and may be forwarded to the configured email address.</p>
        <p className="mt-4 text-slate-400">By using this website, you agree that any information you share is handled responsibly and only for the purpose of communication.</p>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 font-semibold text-white">Return Home</Link>
      </div>
    </main>
  );
}
