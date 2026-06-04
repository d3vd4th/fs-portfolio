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

const talks = [
  { venue: 'YouTube Live (Product Makers)', title: 'The new role of the product designer', link: '#' },
  { venue: 'LinkedIn Live (Interactius)', title: 'I monetized an experiment with Lovable', link: '#' },
  { venue: 'Panel (La Product Conf)', title: 'The art of strategic monetization', link: '#' },
  { venue: 'Talk (Lanzadera, ISDI, Tramontana)', title: 'Entrepreneurship from the product perspective', link: null },
  { venue: 'Interview', title: 'From UX Designer to Entrepreneur', link: '#' },
  { venue: 'Startup advisor', title: 'Tetuan Valley Startup School', link: '#' },
  { venue: 'Visiting Lecturer (Design & UX)', title: "Master's programs", link: null },
];

export default function Talks() {
  const [ref, visible] = useFadeIn();
  return (
    <section id="talks" className={`section section--talks fade-section${visible ? ' visible' : ''}`} ref={ref}>
      <div className="section__header">
        <span className="section__label">TALKS, INTERVIEWS & ARTICLES</span>
        <span className="section__label">Featured</span>
      </div>
      <div className="section__body">
        <table className="data-table data-table--full">
          <tbody>
            {talks.map((t, i) => (
              <tr key={i}>
                <td className="data-table__name">{t.venue}</td>
                <td className="data-table__role">{t.title}</td>
                <td className="data-table__visit">
                  {t.link && <a href={t.link}>Visit <span className="link-arrow">↗</span></a>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
