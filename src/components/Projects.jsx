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

const projects = [
  { name: 'GRC Platform', desc: 'Governance, Risk & Compliance platform with AI-powered cybersecurity features — Python, Flask, AngularJS', link: null },
  { name: 'Enterprise Vendor Portal', desc: 'Model-driven app with Microsoft Power Pages, Power Apps & Copilot integration', link: null },
  { name: 'Student Admission System', desc: 'Full-stack admission management for Kristu Jayanti University — MERN stack', link: null },
  { name: 'MERN Stack Apps', desc: 'Full-stack applications containerised with Docker — React, Node.js, Express, MongoDB', link: null },
  { name: 'RBAC Auth System', desc: 'Multi-tenant role-based access control securing APIs across enterprise customers', link: null },
  { name: 'Async Task Pipeline', desc: 'High-performance background processing with Celery & Redis — 50% latency reduction', link: null },
  { name: 'Cloud Integrations', desc: 'AWS, Azure, Okta, Microsoft 365 & JIRA integrations with secrets management', link: null },
];

export default function Projects() {
  const [ref, visible] = useFadeIn();
  return (
    <section id="projects" className={`section section--projects fade-section${visible ? ' visible' : ''}`} ref={ref}>
      <div className="section__header">
        <span className="section__label">KEY PROJECTS</span>
        <span className="section__label">Selected work</span>
      </div>
      <div className="section__body two-col">
        <div className="col-left">
          <p>These are the systems I've built and shipped. From compliance platforms to cloud integrations — each one solving real production challenges at scale.</p>
        </div>
        <div className="col-right">
          <table className="data-table">
            <tbody>
              {projects.map((p, i) => (
                <tr key={i}>
                  <td className="data-table__name">{p.name}</td>
                  <td className="data-table__role">{p.desc}</td>
                  <td className="data-table__visit">
                    {p.link && <a href={p.link}>Visit <span className="link-arrow">↗</span></a>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
