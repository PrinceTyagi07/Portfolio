import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Section from './Section';

const input = 'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 focus:border-teal-700';

export default function Contact() {
  const form = useRef();
  const [d, setD] = useState({ name: '', email: '', project: '' });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setD({ ...d, [k]: e.target.value });

  const send = async (e) => {
    e.preventDefault();
    if (!d.name || !d.email || !d.project) return toast.warning('Please fill in all fields.');
    setBusy(true);
    try {
      await emailjs.sendForm('service_rw9erbd', 'template_347x0lt', form.current, '6mEANWc3NDSIvrxxQ');
      toast.success('Message sent. I will reply soon.');
      setD({ name: '', email: '', project: '' });
    } catch {
      toast.error('Could not send. Please email me directly.');
    }
    setBusy(false);
  };

  return (
    <Section id="contact" title="Get in touch" sub="Hiring for a Software Developer or DevOps role, or have a project? Write to me.">
      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
        <ul className="space-y-5">
          {[['uil-envelope', 'Email', 'princetyagi1901@gmail.com', 'mailto:princetyagi1901@gmail.com'], ['uil-phone', 'Phone', '08936950459', 'tel:+918936950459'], ['uil-map-marker', 'Location', 'Ghaziabad, Uttar Pradesh']].map(([ic, l, v, h]) => (
            <li key={l} className="flex items-start gap-4">
              <i className={`uil ${ic} rounded-lg bg-teal-50 p-2 text-2xl text-teal-700`} />
              <div><p className="text-sm text-slate-500">{l}</p>{h ? <a href={h} className="font-semibold hover:text-teal-700">{v}</a> : <p className="font-semibold">{v}</p>}</div>
            </li>
          ))}
        </ul>
        <form ref={form} onSubmit={send} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
          <label className="block font-semibold">Name<input name="name" value={d.name} onChange={set('name')} className={input} placeholder="Your name" /></label>
          <label className="block font-semibold">Email<input type="email" name="email" value={d.email} onChange={set('email')} className={input} placeholder="you@example.com" /></label>
          <label className="block font-semibold">Message<textarea name="project" rows={4} value={d.project} onChange={set('project')} className={input} placeholder="Tell me about the role or project" /></label>
          <button disabled={busy} className="rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700 disabled:opacity-60">{busy ? 'Sending...' : 'Send message'}</button>
        </form>
      </div>
      <ToastContainer position="top-right" theme="colored" autoClose={3000} />
    </Section>
  );
}
