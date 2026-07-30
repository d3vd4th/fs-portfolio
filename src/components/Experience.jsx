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

const roles = [
  { company: 'Parafox Technologies', role: 'Full Stack Developer', years: 'Aug 2024–Present', link: '#' },
  { company: 'Sysfore Technologies', role: 'Assoc. Software Engineer Intern', years: 'Jan 2024–Jul 2024', link: '#' },
  { company: 'Computer Valley IT Solutions', role: 'Software Developer Intern', years: 'Feb 2023–Dec 2023', link: '#' },
  { company: 'SDC, Kristu Jayanti College', role: 'Software Developer Intern', years: 'Aug 2023–Nov 2023', link: '#' },
];

export default function Experience() {
  const [ref, visible] = useFadeIn();
  return (
    <section id="experience" className={`section section--experience fade-section${visible ? ' visible' : ''}`} ref={ref}>
      <div className="section__header">
        <span className="section__label">EXPERIENCE</span>
        <span className="section__label">Work history</span>
      </div>
      <div className="section__body two-col">
        <div className="col-left">
          <p>I build end-to-end, from backend systems to pixel-perfect frontends. <strong>2+ years shipping production-critical services</strong> across enterprise and compliance domains. <strong>My sweet spot: architecting scalable solutions</strong> that achieve 99%+ uptime and cut manual effort by 60%+.</p>
        </div>
        <div className="col-right">
          <table className="data-table">
            <tbody>
              {roles.map((r, i) => (
                <tr key={i}>
                  <td className="data-table__name"><a href={r.link}>{r.company}<span className="link-arrow">↗</span></a></td>
                  <td className="data-table__role">{r.role}</td>
                  <td className="data-table__year">{r.years}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
