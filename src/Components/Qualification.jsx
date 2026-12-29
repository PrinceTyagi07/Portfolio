import { useState } from 'react';
import Section from './Section';

const experience = [
  { title: 'MERN Stack Developer', org: 'Triwizer Tech', when: 'Dec 2025 – Oct 2026', pts: [
    'Built the frontend of a multi-role Loan Management System for the finance domain and integrated it with a Flask backend through 25+ REST API endpoints.',
    'Implemented role-based access control for Admin, Office and Agent users, with analytics dashboards, reporting modules and PDF/CSV exports.',
    'Provisioned AWS infrastructure with Terraform (EC2, S3, IAM, VPC, Security Groups) and containerized services with Docker for deployment.',
    'Found and documented backend defects during integration and worked with the backend team to resolve them.',
  ] },
  { title: 'MERN Stack Developer', org: 'Freelance', when: 'Aug 2024 – Nov 2025', pts: [
    'Designed and built responsive full-stack web apps with React.js, Node.js, Express.js and MongoDB, from requirements and UI/UX mockups to delivery.',
    'Implemented REST APIs, JWT authentication and role-based access control.',
    'Deployed projects with Git, GitHub, CI/CD pipelines, Render, Netlify and Vercel.',
  ] },
];
const education = [
  { title: 'B.Tech, Information Technology', org: 'R.D Engineering College, Duhai, Ghaziabad', when: 'Nov 2021 – Nov 2025' },
  { title: 'AWS Cloud Foundations', org: 'Amazon Web Services', when: 'Apr 2024' },
  { title: 'AWS Architecture', org: 'Amazon Web Services' },
  { title: 'MERN Stack', org: 'Great Learning' },
];

export default function Qualification() {
  const [tab, setTab] = useState('exp');
  const items = tab === 'exp' ? experience : education;
  return (
    <Section id="experience" title="Experience" sub="Where I have worked, what I studied and what I am certified in.">
      <div className="mb-8 flex gap-2">
        {[['exp', 'Work'], ['edu', 'Education and certifications']].map(([k, l]) => (
          <button key={k} aria-pressed={tab === k} onClick={() => setTab(k)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === k ? 'bg-slate-900 text-white' : 'border border-slate-300 text-slate-700 hover:border-slate-900'}`}>
            {l}
          </button>
        ))}
      </div>
      <ol className="relative ml-2 max-w-3xl border-l-2 border-slate-200">
        {items.map((i) => (
          <li key={i.title} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-teal-700 bg-slate-50" />
            <h3 className="text-xl font-bold">{i.title}</h3>
            <p className="font-medium text-teal-700">{i.org}</p>
            {i.when && <p className="text-sm text-slate-500">{i.when}</p>}
            {i.pts && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600">
                {i.pts.map((p) => <li key={p}>{p}</li>)}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
