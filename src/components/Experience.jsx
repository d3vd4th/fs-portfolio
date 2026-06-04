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
  { company: 'Nexora', role: 'CPO, Co-founder', years: '2019–Now', link: '#' },
  { company: 'Vaultik', role: 'Product Manager', years: '2021–2022', link: '#' },
  { company: 'Cleverpy', role: 'UX & Design Lead', years: '2017–2021', link: '#' },
  { company: 'DesignLab', role: 'Senior Product Designer', years: '2013–2017', link: '#' },
  { company: 'Pixelwave', role: 'Product Designer', years: '2011–2013', link: '#' },
];

export default function Experience() {
  const [ref, visible] = useFadeIn();
  return (
    <section id="experience" className={`section section--experience fade-section${visible ? ' visible' : ''}`} ref={ref}>
      <div className="section__header">
        <span className="section__label">EXPERIENCE</span>
        <span className="section__label">Selected roles</span>
      </div>
      <div className="section__body two-col">
        <div className="col-left">
          <p>I think like a product person, work like a designer. <strong>15+ years shipping digital products</strong>, from ideas to roadmaps, as a hands-on UX lead and as Founder and CPO. <strong>My sweet spot: turning fuzzy problems into clear plans</strong> and experiences people actually enjoy.</p>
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
