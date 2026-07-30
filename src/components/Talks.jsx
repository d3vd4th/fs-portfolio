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

const entries = [
  { type: 'Education', title: 'Master of Computer Applications (MCA) — Kristu Jayanti University, Bangalore', detail: '2022–2024 · Distinction — 86%', link: null },
  { type: 'Education', title: 'Bachelor of Computer Applications (BCA) — KGI, Bangalore North University', detail: '2019–2022 · First Class — 85%', link: null },
  { type: 'Certification', title: 'AWS Solutions Architecture', detail: 'AWS Academy Graduate', link: null },
  { type: 'Certification', title: 'AWS Academy Cloud Architecting', detail: 'AWS Academy Graduate', link: null },
  { type: 'Certification', title: 'NodeJS: The Complete Guide (MVC, REST APIs)', detail: 'Udemy, 2023', link: null },
];

export default function Talks() {
  const [ref, visible] = useFadeIn();
  return (
    <section id="talks" className={`section section--talks fade-section${visible ? ' visible' : ''}`} ref={ref}>
      <div className="section__header">
        <span className="section__label">EDUCATION & CERTIFICATIONS</span>
        <span className="section__label">Credentials</span>
      </div>
      <div className="section__body">
        <table className="data-table data-table--full">
          <tbody>
            {entries.map((t, i) => (
              <tr key={i}>
                <td className="data-table__name">{t.type}</td>
                <td className="data-table__role">{t.title}</td>
                <td className="data-table__visit">
                  {t.detail && <span style={{ color: '#999', fontSize: '13px' }}>{t.detail}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
