import React, { useState, useEffect, useRef } from 'react';
import './HomeBanner.css';

const interval = 2500;
const slides = [
 ['01-factory','Factory','Factory direct','Custom Paper Bags','Made for your brand.','From your first sample to your bulk order.','Request a quote','Kraft, white and green paper bags by a production line','#14261d','#1b5439','#f6f6f1','95%','linear-gradient(90deg,#fafbf6ef 0%,#fafbf6dc 33%,#fafbf6bd 42%,#fafbf600 51%)'],
 ['02-sampling','Kraft','Materials & handles','Kraft Paper Bags','Choose your handle.','Soft cotton straps or a clean die-cut grip.','Request a sample','Kraft bag samples with cotton handles and a die-cut grip','#262c1d','#40552d','#f9f4e9','100%','linear-gradient(90deg,#fff7e993,#fff7e961 30%,transparent 45%)'],
 ['03-bakery','Bakery','Bakery & café','Bakery Paper Bags','Fresh to go.','Sized for pastry boxes and takeaway coffee.','Get a bakery quote','Branded takeaway bag with a croissant and coffee','#372013','#783b1d','#fff3df','90%','linear-gradient(90deg,#fff3d9b0,#fff3d979 31%,transparent 53%)'],
 ['04-boutique','Boutique','Boutique retail','Luxury Paper Bags','Your logo, embossed.','Pair textured paper with woven handles or satin bows.','Explore custom finishes','Embossed ivory shopping bag and satin bow gift bag','#211e1b','#594033','#f5eee5','100%','linear-gradient(90deg,#fff7ebdc,#fff7ebb3 32%,transparent 46%)'],
 ['05-holiday','Holiday','Seasonal gifting','Holiday Paper Bags','Finished in gold.','Gold foil and satin ribbon for your holiday collection.','Plan a holiday order','Forest green gift bag with gold foil and a ribbon handle','#fffaf0','#efca86','#092418','85%','none','#17281c']
].map(([id, name, label, title, subtitle, description, action, alt, ink, accent, paper, position, wash, button]) => ({
  id, name, label, title, subtitle, description, action, alt,
  style: { '--slide-ink': ink, '--accent': accent, '--slide-paper': paper, '--pos': position, '--wash': wash, '--button': button || '#fff' },
}));

export default function HomeBanner({ onQuote }) {
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: -1 });
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const touch = useRef(null);
  const steps = useRef(null);
  const stopped = paused || hidden;
  const select = (index) => setSlide(old => {
    const next = (index + slides.length) % slides.length;
    return next === old.active ? old : { active: next, previous: old.active };
  });

  useEffect(() => {
    const check = () => setHidden(document.hidden);
    check();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
    document.addEventListener('visibilitychange', check);
    return () => document.removeEventListener('visibilitychange', check);
  }, []);

  useEffect(() => {
    if (stopped) return;
    const timer = window.setTimeout(() => select(active + 1), interval);
    return () => window.clearTimeout(timer);
  }, [active, stopped]);

  function onKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const target = (active + (event.key === 'ArrowLeft' ? -1 : 1) + slides.length) % slides.length;
    select(target);
    steps.current.children[target].focus({ preventScroll: true });
  }

  function endSwipe(event) {
    if (!touch.current) return;
    const dx = event.changedTouches[0].clientX - touch.current.clientX;
    const dy = event.changedTouches[0].clientY - touch.current.clientY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) select(active + (dx < 0 ? 1 : -1));
    touch.current = null;
  }

  return (
    <section className="pbw-slider" id="top" aria-label="Paper bag collections" aria-roledescription="carousel"
      style={{ '--interval': interval + 'ms' }} onKeyDown={onKeyDown}>
      <div className="stage" onFocus={() => setPaused(true)}
        onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null; }}
        onTouchCancel={() => { touch.current = null; }} onTouchEnd={endSwipe}>
        {slides.map((s, i) => {
          const Heading = i === 0 ? 'h1' : 'h2';
          const options = s.id === '04-boutique';
          return (
            <article key={s.id} style={s.style} className={i === active ? 'on' : i === previous ? 'last' : ''}
              aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`} aria-hidden={i !== active}>
              <img src={`/assets/images/pbw-banner/${s.id}.webp`} width="1920" height="800" draggable={false}
                alt={s.alt} fetchpriority={i === 0 ? 'high' : 'low'} decoding="async" />
              <div className="copy">
                <div className="tag">{s.label}</div>
                <Heading className="headline">{s.title}<em>{s.subtitle}</em></Heading>
                <p>{s.description}</p>
                <a className="action" tabIndex={i === active ? 0 : -1} href={options ? '/paper-bag-selection.html' : '#quote'}
                  onClick={options ? undefined : e => { e.preventDefault(); onQuote(); }}>
                  {s.action}<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7" /></svg>
                </a>
              </div>
            </article>
          );
        })}
      </div>
      <div className={stopped ? 'controls stopped' : 'controls'}>
        <div className="steps" ref={steps}>
          {slides.map((s, i) => (
            <button key={s.id} type="button" className="step" aria-current={i === active || undefined}
              aria-label={s.title} onClick={() => select(i)}>
              <span>{s.id.slice(0, 2)}</span><b>{s.name}</b>
            </button>
          ))}
        </div>
        <div className="tools">
          <button type="button" aria-label="Previous slide" onClick={() => select(active - 1)}>
            <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button className="toggle" type="button" aria-label={paused ? 'Play' : 'Pause'} onClick={() => setPaused(!paused)}>
            <svg viewBox="0 0 24 24"><path d={paused ? 'M6 3L21 12 6 21Z' : 'M5 3h5v18H5zM14 3h5v18h-5z'} /></svg>
          </button>
          <button type="button" aria-label="Next slide" onClick={() => select(active + 1)}>
            <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
