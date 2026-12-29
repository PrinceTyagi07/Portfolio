const social = [
  ['https://github.com/PrinceTyagi07', 'uil-github-alt', 'GitHub'],
  ['https://www.linkedin.com/in/prince-tyagi-40248325a/', 'uil-linkedin-alt', 'LinkedIn'],
  ['https://www.instagram.com/prince_tyagi._.07/', 'uil-instagram', 'Instagram'],
];

export default function Homeintro() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-[1.3fr_1fr] md:py-24">
      <div className="rise">
        <p className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-sm font-medium text-teal-800">
          <span className="h-2 w-2 rounded-full bg-teal-600" />
          Open to full-time Software Developer and DevOps roles
        </p>
        <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] md:text-6xl">I build finance web apps and the cloud they run on.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
          Prince Tyagi here, a software developer with 1.5+ years of experience in Next.js, TypeScript and the MERN stack. I built a multi-role Loan Management System end to end, then provisioned its AWS infrastructure with Terraform and Docker.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700">View projects</a>
          <a href="mailto:princetyagi1901@gmail.com?subject=Hello&body=Hi Prince," className="rounded-lg border border-slate-300 px-5 py-3 font-semibold hover:border-slate-900">Say hello</a>
        </div>
        <div className="mt-8 flex gap-4">
          {social.map(([href, icon, label]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="text-slate-500 hover:text-teal-700">
              <i className={`uil ${icon} text-3xl`} />
            </a>
          ))}
        </div>
      </div>
      <div className="rise mx-auto w-64 md:w-full md:max-w-sm">
        <div className="relative">
          <div className="absolute -inset-3 translate-x-3 translate-y-3 rounded-[2rem] bg-teal-100" />
          <img src="/images/profile6.jpeg" alt="Prince Tyagi" className="relative aspect-square w-full rounded-[2rem] border border-slate-200 bg-white object-cover object-top" />
        </div>
      </div>
    </section>
  );
}
