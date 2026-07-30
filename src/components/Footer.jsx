export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const photos = [
    { rot: '-4deg', x: '0px', y: '0px', bg: '#6b7b8d' },
    { rot: '5deg', x: '60px', y: '-30px', bg: '#8b7355' },
    { rot: '-2deg', x: '120px', y: '20px', bg: '#5a6e5a' },
    { rot: '7deg', x: '30px', y: '60px', bg: '#7b6b8d' },
    { rot: '-6deg', x: '160px', y: '-10px', bg: '#8d7b6b', sm: true },
    { rot: '3deg', x: '90px', y: '80px', bg: '#6b8d7b', sm: true },
  ];

  return (
    <footer id="footer" className="footer">
      {/* Marquee */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          <span className="marquee__text">DEVADATHAN S · DEVADATHAN S · DEVADATHAN S · DEVADATHAN S ·&nbsp;</span>
          <span className="marquee__text">DEVADATHAN S · DEVADATHAN S · DEVADATHAN S · DEVADATHAN S ·&nbsp;</span>
        </div>
      </div>

      {/* Footer body */}
      <div className="footer__body">
        <div className="footer__links">
          <a href="https://linkedin.com/in/devadathan-s" className="footer__link" target="_blank" rel="noopener noreferrer">
            LinkedIn <span className="link-arrow">↗</span>
          </a>
          <a href="mailto:devadathans.dev@gmail.com" className="footer__link">
            Contact <span className="link-arrow">↑</span>
          </a>
        </div>
        <div className="footer__collage">
          {photos.map((p, i) => (
            <div
              key={i}
              className={`collage-photo${p.sm ? ' collage-photo--sm' : ''}`}
              style={{ '--rot': p.rot, '--x': p.x, '--y': p.y, background: p.bg }}
              aria-label={`Photo ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Footer bar */}
      <div className="footer__bar">
        <span className="footer__copy">© 2026 Devadathan S</span>
        <button className="footer__back-top" onClick={scrollToTop}>Back to top ↑</button>
      </div>
    </footer>
  );
}
