import { useEffect } from 'react';

export default function CursorGlow() {
  useEffect(() => {
    const glow = document.createElement('div');
    glow.className = 'pointer-events-none fixed left-0 top-0 z-[60] h-12 w-12 rounded-full border border-white/20 bg-primary/10 blur-2xl';
    document.body.appendChild(glow);

    const onMove = (event) => {
      glow.style.transform = `translate(${event.clientX - 24}px, ${event.clientY - 24}px)`;
    };

    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      glow.remove();
    };
  }, []);

  return null;
}
