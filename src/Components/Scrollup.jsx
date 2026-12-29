import { useEffect, useState } from 'react';

export default function Scrollup() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY >= 560);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <a href="#home" aria-label="Back to top"
      className={`fixed bottom-6 right-5 z-40 rounded-lg bg-slate-900 px-2 py-1 text-white transition-all duration-300 hover:bg-teal-700 md:right-8 ${show ? 'translate-y-0 opacity-90' : 'pointer-events-none translate-y-6 opacity-0'}`}>
      <i className="uil uil-arrow-up text-2xl" />
    </a>
  );
}
