import Section from './Section';

const stats = [['1.5+', 'Years of experience'], ['25+', 'Frontend pages built'], ['25+', 'REST endpoints integrated'], ['AWS', 'Cloud Foundations certified']];
const points = [
  ['Frontend', 'Built the complete frontend of a multi-role Loan Management System in Next.js, TypeScript and Tailwind CSS, connected to 25+ Flask REST endpoints through a custom typed API client.'],
  ['Access and reporting', 'Implemented role-based access for Admin, Office and Agent users, plus analytics dashboards and PDF/CSV exports used for collections, disbursements and risk tracking.'],
  ['DevOps', 'Provisioned AWS (EC2, S3, IAM, VPC, Security Groups) with Terraform, containerized services with Docker, and worked with GitHub Actions CI/CD, Nginx and Grafana.'],
  ['Integration', 'Found and documented backend defects such as missing tables, wrong function signatures, case-sensitivity and timezone bugs, and worked with the backend side to fix them.'],
];
const cvs = [['/files/Prince_Tyagi_Resume.pdf', 'Software Developer CV'], ['/files/Prince_Tyagi_DevOps.pdf', 'DevOps CV']];

export default function About() {
  return (
    <Section id="about" title="About me" sub="Frontend developer who also owns the deployment.">
      <div className="grid items-start gap-10 md:grid-cols-[300px_1fr]">
        <img src="/images/profileimg2.png" alt="Prince Tyagi" className="mx-auto w-60 rounded-2xl border border-slate-200 bg-white md:w-full" />
        <div>
          <dl className="space-y-5">
            {points.map(([t, d]) => (
              <div key={t} className="border-l-2 border-teal-700 pl-4">
                <dt className="font-display font-bold">{t}</dt>
                <dd className="mt-1 text-slate-600">{d}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map(([n, l]) => (
              <div key={l} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="font-display text-2xl font-extrabold text-teal-700">{n}</p>
                <p className="mt-1 text-sm text-slate-600">{l}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {cvs.map(([href, label], i) => (
              <a key={href} href={href} download className={`rounded-lg px-5 py-3 font-semibold ${i === 0 ? 'bg-slate-900 text-white hover:bg-slate-700' : 'border border-slate-300 hover:border-slate-900'}`}>
                <i className="uil uil-file-download-alt mr-2" />{label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
