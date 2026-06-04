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
  { name: 'BenchCanvas', desc: 'The AI canvas for product research and competitor analysis', link: '#' },
  { name: 'LovablePrompts.app', desc: 'Turn ideas into build-ready prompts for vibe coding tools', link: '#' },
  { name: 'Pencil.dev to Figma', desc: 'Figma plugin', link: '#' },
  { name: 'Chromadynamic', desc: 'Generative art experiment', link: '#' },
  { name: 'CodeScape', desc: 'Creative coding experiment', link: '#' },
  { name: 'LensVault', desc: 'Photography', link: '#' },
  { name: 'InkThread', desc: 'Illustration', link: '#' },
];

export default function Projects() {
  const [ref, visible] = useFadeIn();
  return (
    <section id="projects" className={`section section--projects fade-section${visible ? ' visible' : ''}`} ref={ref}>
      <div className="section__header">
        <span className="section__label">SIDE, FUN PROJECTS</span>
        <span className="section__label">Selected work</span>
      </div>
      <div className="section__body two-col">
        <div className="col-left">
          <p>Side projects are my lab. I use them to explore new tools, push craft, and turn curiosity into prototypes. Pure experimentation, total freedom.</p>
        </div>
        <div className="col-right">
          <table className="data-table">
            <tbody>
              {projects.map((p, i) => (
                <tr key={i}>
                  <td className="data-table__name">{p.name}</td>
                  <td className="data-table__role">{p.desc}</td>
                  <td className="data-table__visit"><a href={p.link}>Visit <span className="link-arrow">↗</span></a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
