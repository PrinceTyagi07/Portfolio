import { useState } from 'react';
import Section from './Section';

// Add the real NGO links here. Buttons stay hidden while these are empty.
const NGO_LIVE = '';
const NGO_GITHUB = '';

const featured = [
  { title: 'Loan Management System', note: 'Built at Triwizer Tech for the finance domain',
    stack: 'Next.js, TypeScript, Tailwind CSS, Flask REST APIs, AWS, Terraform, Docker',
    pts: ['Admin, Office and Agent roles, each seeing only its own data', '7-page Business Insights suite, employee CRUD, loan plans with bulk transfers, transaction ledger and change-request approvals', '25+ pages on a custom typed API client with loading and error states'] },
  { title: 'NGO Website', note: '2025, for a government-authorized NGO',
    stack: 'React.js, Node.js, Express.js, MongoDB, Razorpay, Tailwind CSS, Netlify',
    pts: ['Donation and awareness platform with SEO-friendly design', 'Razorpay payments, volunteer registration and a content management system'], live: NGO_LIVE, github: NGO_GITHUB },
];

const more = [
  { t: 'TripFix Travel Booking', i: 'mern.png', c: ['React', 'MERN'], d: 'Search cities, book trips and edit bookings. React, Node, MongoDB.', live: 'https://marvelous-yeot-35f061.netlify.app/home' },
  { t: 'Zesco Online Store', i: 'reactecommerce.png', c: ['React'], d: 'E-commerce app with cart, wishlist and checkout. React and Redux.', live: 'https://zesco.netlify.app/' },
  { t: 'Doc Up', i: 'firebasedocupapp.png', c: ['React'], d: 'Create, edit and delete text documents. React and Firebase.', live: 'https://doc-up-app.vercel.app/' },
  { t: 'Quiz App', i: 'quizappreact.png', c: ['React'], d: '10-question quiz with dark mode, built with Context API.', live: 'https://quiz-app-react-delta-beryl.vercel.app/' },
  { t: 'Netflix UI', i: 'netflixreact.png', c: ['React'], d: 'Netflix-style interface with a large film collection.', live: 'https://netflix-7a546.netlify.app/' },
  { t: 'ProBuy Store', i: 'meanproject.png', c: [], d: 'MEAN e-commerce app with PayPal checkout.', live: 'https://probuy-frontend.vercel.app/' },
  { t: 'Dice Game', i: 'reactgameapp.png', c: ['React'], d: 'Pick a number, roll the dice and score points.', live: 'https://dicegame141.netlify.app/' },
  { t: 'Weather App', i: 'jsweather.png', c: ['JavaScript'], d: 'Shows humidity, wind and pressure for any city.', live: 'https://weathercheck1478.netlify.app/' },
  { t: 'Calculator', i: 'jscalculator.png', c: ['JavaScript'], d: 'Basic arithmetic calculator in JavaScript.', live: 'https://calculator1901.netlify.app/', github: 'https://github.com/PrinceTyagi07/Webdevelopment/tree/main/web_projects/basic_projects/Calculator_08' },
];

const Btn = ({ href, children }) => href ? (
  <a href={href} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:border-slate-900">{children}</a>
) : null;

export default function Projects() {
  const [f, setF] = useState('All');
  const list = f === 'All' ? more : more.filter((p) => p.c.includes(f));
  return (
    <Section id="projects" title="Projects" sub="Two projects from my resume, followed by smaller builds.">
      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((p) => (
          <article key={p.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-2xl font-bold">{p.title}</h3>
            <p className="text-sm text-teal-700">{p.note}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">{p.pts.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="mt-4 text-sm text-slate-500">{p.stack}</p>
            {(p.live || p.github) && <div className="mt-5 flex gap-3"><Btn href={p.live}>Live site</Btn><Btn href={p.github}>GitHub</Btn></div>}
          </article>
        ))}
      </div>

      <h3 className="mb-4 mt-16 text-2xl font-bold">More builds</h3>
      <div className="mb-6 flex flex-wrap gap-2">
        {['All', 'JavaScript', 'React', 'MERN'].map((k) => (
          <button key={k} aria-pressed={f === k} onClick={() => setF(k)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${f === k ? 'bg-slate-900 text-white' : 'border border-slate-300 text-slate-700 hover:border-slate-900'}`}>{k}</button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <article key={p.t} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <img src={`/images/${p.i}`} alt={p.t} loading="lazy" className="h-44 w-full border-b border-slate-200 object-cover" />
            <div className="p-4">
              <h4 className="font-display font-bold">{p.t}</h4>
              <p className="mt-1 text-sm text-slate-600">{p.d}</p>
              <div className="mt-4 flex gap-2"><Btn href={p.live}>Live demo</Btn><Btn href={p.github}>Code</Btn></div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
