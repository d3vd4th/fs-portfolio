import { useRef, useEffect, useState } from 'react';

function useFadeIn() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.unobserve(entry.target); } },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}

const cards = [
  {
    id: 'fullstack-dev',
    title: 'Full Stack Development',
    desc: 'Building scalable apps with React, Angular, Node.js, Python/Flask/FastAPI, and cloud infrastructure.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#111" strokeWidth="1.2">
        <rect x="4" y="6" width="32" height="22" rx="2" />
        <line x1="14" y1="32" x2="26" y2="32" />
        <line x1="20" y1="28" x2="20" y2="32" />
      </svg>
    ),
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    desc: 'AWS infrastructure, Docker containerisation, CI/CD pipelines, and production monitoring with CloudWatch.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#111" strokeWidth="1.2">
        <path d="M10 28c-4 0-6-3-6-6s2-6 6-6c0-5 4-9 9-9 4 0 7 2 8 6 4 0 8 3 8 7s-3 7-7 7H10z" />
      </svg>
    ),
  },
  {
    id: 'system-architecture',
    title: 'System Architecture',
    desc: 'Designing multi-tenant, microservices-based systems with RBAC, REST APIs, and clean architecture.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#111" strokeWidth="1.2">
        <polygon points="20,2 37,11 37,29 20,38 3,29 3,11" />
        <circle cx="20" cy="20" r="5" />
      </svg>
    ),
  },
  {
    id: 'database-engineering',
    title: 'Database Engineering',
    desc: 'PostgreSQL & MongoDB optimisation, schema design, strategic indexing, and query performance tuning.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#111" strokeWidth="1.2">
        <ellipse cx="20" cy="10" rx="14" ry="5" />
        <path d="M6 10v10c0 2.8 6.3 5 14 5s14-2.2 14-5V10" />
        <path d="M6 20v10c0 2.8 6.3 5 14 5s14-2.2 14-5V20" />
      </svg>
    ),
  },
];

function Card({ id, title, desc, icon }) {
  return (
    <div className="card" id={`card-${id}`}>
      <span className="handle handle--tl" />
      <span className="handle handle--tr" />
      <span className="handle handle--bl" />
      <span className="handle handle--br" />
      <div className="card__icon">{icon}</div>
      <h3 className="card__title">{title}</h3>
      <p className="card__desc">{desc}</p>
    </div>
  );
}

export default function Expertise() {
  const [ref, visible] = useFadeIn();
  return (
    <section id="expertise" className={`section section--expertise fade-section${visible ? ' visible' : ''}`} ref={ref}>
      <div className="section__header">
        <span className="section__label">EXPERTISE</span>
        <span className="section__label" />
      </div>
      <div className="section__body two-col two-col--expertise">
        <div className="col-left col-left--expertise">
          <p className="big-statement">I blend frontend craft, backend engineering, cloud architecture, and system design <strong>to build production-grade software that scales.</strong></p>
        </div>
        <div className="col-right">
          <div className="card-grid">
            {cards.map((c) => <Card key={c.id} {...c} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
