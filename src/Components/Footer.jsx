const links = [['#about', 'About'], ['#skills', 'Skills'], ['#experience', 'Experience'], ['#projects', 'Projects'], ['#contact', 'Contact']];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-10 text-center md:flex-row md:justify-between md:text-left">
        <p className="font-display text-lg font-bold">चौ. प्रिंस त्यागी★</p>
        <nav className="flex flex-wrap justify-center gap-5 text-sm font-medium text-slate-600">
          {links.map(([h, l]) => <a key={h} href={h} className="hover:text-teal-700">{l}</a>)}
        </nav>
        <p className="text-sm text-slate-500">© 2026 Prince Tyagi. Built with React and Tailwind CSS.</p>
      </div>
    </footer>
  );
}
