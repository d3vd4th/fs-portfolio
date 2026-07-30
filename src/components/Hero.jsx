import { useState, useRef, useCallback, useEffect } from 'react';

function DraggableElement({ children, className, style: extraStyle = {}, delay = 0 }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [selected, setSelected] = useState(false);
  const [animatedIn, setAnimatedIn] = useState(false);
  const dragging = useRef(false);
  const startPos = useRef({ x: 0, y: 0 });
  const startMouse = useRef({ x: 0, y: 0 });
  const elRef = useRef(null);

  // Fade-in on mount
  useEffect(() => {
    const timer = setTimeout(() => setAnimatedIn(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  // Click outside to deselect
  useEffect(() => {
    if (!selected) return;
    const handleClickOutside = (e) => {
      if (elRef.current && !elRef.current.contains(e.target)) {
        setSelected(false);
      }
    };
    document.addEventListener('pointerdown', handleClickOutside);
    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, [selected]);

  const onPointerDown = useCallback((e) => {
    e.stopPropagation();
    if (!selected) {
      setSelected(true);
      return;
    }
    // Start dragging
    e.preventDefault();
    dragging.current = true;
    startPos.current = { x: pos.x, y: pos.y };
    startMouse.current = { x: e.clientX, y: e.clientY };
    elRef.current?.setPointerCapture(e.pointerId);
  }, [selected, pos]);

  const onPointerMove = useCallback((e) => {
    if (!dragging.current) return;
    e.preventDefault();
    setPos({
      x: startPos.current.x + (e.clientX - startMouse.current.x),
      y: startPos.current.y + (e.clientY - startMouse.current.y),
    });
  }, []);

  const onPointerUp = useCallback((e) => {
    if (dragging.current) {
      dragging.current = false;
      elRef.current?.releasePointerCapture(e.pointerId);
    }
  }, []);

  return (
    <div
      ref={elRef}
      className={`draggable-wrap ${selected ? 'draggable-wrap--selected' : ''} ${className || ''}`}
      style={{
        transform: animatedIn
          ? `translate(${pos.x}px, ${pos.y}px)`
          : `translate(${pos.x}px, ${pos.y + 20}px)`,
        opacity: animatedIn ? 1 : 0,
        transition: dragging.current
          ? 'none'
          : 'opacity 0.8s ease, transform 0.8s ease',
        cursor: selected ? 'grab' : 'default',
        userSelect: 'none',
        touchAction: 'none',
        position: 'relative',
        zIndex: selected ? 10 : 1,
        ...extraStyle,
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      {selected && (
        <>
          <span className="sel-handle sel-handle--tl" />
          <span className="sel-handle sel-handle--tr" />
          <span className="sel-handle sel-handle--bl" />
          <span className="sel-handle sel-handle--br" />
          <span className="sel-handle sel-handle--tm" />
          <span className="sel-handle sel-handle--bm" />
          <span className="sel-handle sel-handle--ml" />
          <span className="sel-handle sel-handle--mr" />
        </>
      )}
      {children}
    </div>
  );
}

export default function Hero() {
  const scrollToExperience = () => {
    const el = document.getElementById('experience');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      <div className="hero__content">
        <DraggableElement className="draggable-photo" delay={200}>
          <div className="hero__photo-wrap">
            <img src="/profile.png" alt="Devadathan S" className="hero__photo" />
          </div>
        </DraggableElement>

        <div className="hero__name-block">
          <DraggableElement className="draggable-name" delay={0}>
            <h1 className="hero__name">
              <span className="hero__line hero__line--1" style={{ animation: 'none', opacity: 1, transform: 'none' }}>DEVADATHAN</span>
              <span className="hero__line hero__line--2 chromatic" style={{ animation: 'none', opacity: 1, transform: 'none' }}>S</span>
            </h1>
          </DraggableElement>

          <DraggableElement className="draggable-bio" delay={400}>
            <div className="hero__bio" style={{ position: 'static', animation: 'none', opacity: 1 }}>
              <p>Full Stack Developer. 2+ years building scalable distributed systems and high-performance apps. I ship production-critical services with 99%+ uptime.</p>
            </div>
          </DraggableElement>
        </div>
      </div>
      <div className="hero__cta" style={{ animation: 'none', opacity: 1 }}>
        <button className="btn-pill" onClick={scrollToExperience}>Get to know me</button>
        <span className="hero__scroll-hint">Or scroll down <span className="arrow-down">↓</span></span>
      </div>
    </section>
  );
}
