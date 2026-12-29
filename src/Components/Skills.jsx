import Section from './Section';

const groups = [
  ['Languages', 'JavaScript, TypeScript, Python, SQL, HTML5, CSS3'],
  ['Frontend', 'React.js, Next.js, Tailwind CSS, GSAP, Context API, Responsive UI'],
  ['Backend', 'Node.js, Express.js, FastAPI, REST API design, JWT authentication, RBAC'],
  ['Databases', 'MongoDB, MySQL, PostgreSQL'],
  ['Cloud and AWS', 'EC2, S3, RDS, IAM, VPC, Security Groups'],
  ['DevOps and IaC', 'Docker, Docker Compose, Terraform, GitHub Actions, CI/CD'],
  ['Monitoring and servers', 'Grafana, Nginx reverse proxy, Linux administration, Uptime monitoring, Container metrics'],
  ['Core CS', 'Data Structures and Algorithms, OOP, Operating Systems, Networking, SDLC, Agile'],
  ['Tools', 'Git, GitHub, Postman, Cloudinary, Razorpay, jsPDF'],
];

export default function Skills() {
  return (
    <Section id="skills" title="Skills" sub="From the React component to the server it is deployed on.">
      <div className="divide-y divide-slate-200 border-y border-slate-200">
        {groups.map(([label, items]) => (
          <div key={label} className="grid gap-3 py-5 md:grid-cols-[220px_1fr]">
            <h3 className="text-lg font-bold">{label}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.split(', ').map((s) => (
                <li key={s} className="rounded-md border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700">{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
