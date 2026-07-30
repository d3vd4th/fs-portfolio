import { useState, useRef, useEffect } from 'react';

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

export default function Chat() {
  const [value, setValue] = useState('');
  const [ref, visible] = useFadeIn();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) {
      alert('Thanks for asking! This feature is coming soon.');
      setValue('');
    }
  };

  return (
    <section id="chat" className={`section section--chat fade-section${visible ? ' visible' : ''}`} ref={ref}>
      <div className="chat-container">
        <h2 className="chat__heading">Pick my brain!</h2>
        <p className="chat__subtext">Ask anything about full-stack development, system design, or cloud architecture. You'll get an instant answer based on my experience and real work.</p>
        <form className="chat__form" onSubmit={handleSubmit}>
          <div className="chat__input-wrap">
            <input
              type="text"
              className="chat__input"
              placeholder="Ask me about React, Python, AWS, system design..."
              maxLength={500}
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <button type="submit" className="chat__submit" aria-label="Submit question">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 9h12M11 5l4 4-4 4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          <div className="chat__meta">
            <span className="chat__disclaimer">AI powered answers, trained on my knowledge base. It can be wrong sometimes.</span>
            <span className="chat__count">{value.length}/500</span>
          </div>
        </form>
      </div>
    </section>
  );
}
