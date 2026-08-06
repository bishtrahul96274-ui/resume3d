import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiMenu, FiX, FiHeadphones } from 'react-icons/fi';
import LogoBadge from './LogoBadge';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = navItems.map((item) => item.href.replace('#', ''));
    const observers = [];

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(section);
            }
          });
        },
        { threshold: 0.45 }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 py-4 lg:px-8">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-panel/70 px-4 py-3 shadow-neon backdrop-blur-xl"
      >
        <Link to="/" className="flex items-center gap-3 text-white">
          <LogoBadge />
          <span className="text-sm font-semibold uppercase tracking-[0.3em]">RB</span>
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const sectionId = item.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`text-sm transition ${isActive ? 'text-white' : 'text-slate-300 hover:text-white'}`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <a href="#contact" className="hidden rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/15 md:inline-flex">Contact</a>
          <button onClick={() => setOpen(true)} className="rounded-full border border-white/10 bg-white/10 p-2 text-white md:hidden" aria-label="Open menu">
            <FiMenu size={18} />
          </button>
        </div>
      </motion.nav>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/90 p-4 md:hidden">
          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-panel/90 p-6 backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between">
              <div className="text-lg font-semibold">Menu</div>
              <button onClick={() => setOpen(false)} className="rounded-full border border-white/10 p-2 text-white" aria-label="Close menu">
                <FiX size={18} />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-xl border border-white/10 px-4 py-3 text-slate-200"
            >
              {item.label}
            </a>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm text-slate-400">
              <FiHeadphones />
              <span>Available for remote / full-time work</span>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
