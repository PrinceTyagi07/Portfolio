export default function Section({ id, title, sub, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
        {sub && <p className="mt-3 text-slate-600">{sub}</p>}
      </div>
      {children}
    </section>
  );
}
