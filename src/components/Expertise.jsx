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
    id: 'product-innovation',
    title: 'Product Innovation',
    desc: 'I turn fuzzy inputs into clear product direction, smart experiments, and shippable increments.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#111" strokeWidth="1.2">
        <polygon points="20,2 38,20 20,38 2,20" />
        <circle cx="20" cy="20" r="6" />
      </svg>
    ),
  },
  {
    id: 'product-design',
    title: 'Product Design',
    desc: 'I craft simple flows and crisp UI, balancing usability, accessibility, and visual polish.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#111" strokeWidth="1.2">
        <line x1="20" y1="4" x2="20" y2="36" />
        <line x1="4" y1="20" x2="36" y2="20" />
        <line x1="8" y1="8" x2="32" y2="32" />
        <line x1="32" y1="8" x2="8" y2="32" />
      </svg>
    ),
  },
  {
    id: 'vibe-coding',
    title: 'Vibe Coding',
    desc: 'I use AI assisted building to explore, validate, and iterate at speed.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#111" strokeWidth="1.2">
        <line x1="4" y1="10" x2="36" y2="10" />
        <line x1="4" y1="17" x2="36" y2="17" />
        <line x1="4" y1="24" x2="36" y2="24" />
        <line x1="4" y1="31" x2="36" y2="31" />
      </svg>
    ),
  },
  {
    id: 'ai-workflows',
    title: 'AI Workflows',
    desc: 'I apply the right tools across research, ideation, copy, design, and delivery to amplify output.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#111" strokeWidth="1.2">
        <polygon points="20,2 37,11 37,29 20,38 3,29 3,11" />
        <circle cx="20" cy="20" r="5" />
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
          <p className="big-statement">I blend product thinking, design craft, vibe coding speed, and AI workflows <strong>to ship better work, faster.</strong></p>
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
