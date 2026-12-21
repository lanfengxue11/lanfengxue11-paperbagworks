import { ArrowUpRight, CircleCheck, MessageCircle } from 'lucide-react';
import React, { useState, useEffect, useRef } from 'react';
import './HomeBanner.css';

const interval = 3500;
const slides = [
 ['01-factory','Factory','Factory direct','Custom Paper Bags','Made for your brand.','Custom printed paper bags for retail, bakery and gifting. Choose paper, handles and finishes for branded paper bags with your logo, then request samples and a wholesale quote.','Start a project','Kraft, white and green paper bags by a production line','#14261d','#1b5439','#f6f6f1','95%','linear-gradient(90deg,#fafbf6ef 0%,#fafbf6dc 33%,#fafbf6bd 42%,#fafbf600 51%)'],
 ['02-sampling','Kraft','Materials & handles','Kraft Paper Bags','Choose your handle.','Soft cotton straps or a clean die-cut grip. Compare both styles with your logo printed on natural kraft paper.','Request a sample','Kraft bag samples with cotton handles and a die-cut grip','#262c1d','#40552d','#f9f4e9','100%','linear-gradient(90deg,#fff7e993,#fff7e961 30%,transparent 45%)'],
 ['03-bakery','Bakery','Bakery & café','Bakery Paper Bags','Fresh to go.','Sized for pastry boxes and takeaway coffee. A wide base keeps boxes flat, and twisted paper handles make the morning run easier.','Get a bakery quote','Branded takeaway bag with a croissant and coffee','#372013','#783b1d','#fff3df','90%','linear-gradient(90deg,#fff3d9b0,#fff3d979 31%,transparent 53%)'],
 ['04-boutique','Boutique','Boutique retail','Luxury Paper Bags','Your logo, embossed.','Pair textured paper with woven handles or satin bows. Emboss your logo for a finish your customers can feel.','Explore custom finishes','Embossed ivory shopping bag and satin bow gift bag','#211e1b','#594033','#f5eee5','100%','linear-gradient(90deg,#fff7ebdc,#fff7ebb3 32%,transparent 46%)'],
 ['05-holiday','Holiday','Seasonal gifting','Holiday Paper Bags','Finished in gold.','Gold foil and satin ribbon for your holiday collection. Complete each bag with a gift tag in your brand colors.','Plan a holiday order','Forest green gift bag with gold foil and a ribbon handle','#fffaf0','#efca86','#092418','85%','none','#17281c']
].map(([id, name, label, title, subtitle, description, action, alt, ink, accent, paper, position, wash, button]) => ({
  id, name, label, title, subtitle, description, action, alt,
  style: { '--slide-ink': ink, '--accent': accent, '--slide-paper': paper, '--pos': position, '--wash': wash, '--button': button || '#fff' },
}));

export default function HomeBanner({ onQuote }) {
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: -1 });
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const touch = useRef(null);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const stopped = paused || hidden || hover || focused;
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
    if (event.key === ' ' && event.target === event.currentTarget) {
      event.preventDefault();
      setPaused(value => !value);
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    event.currentTarget.focus({ preventScroll: true });
    select(active + (event.key === 'ArrowLeft' ? -1 : 1));
  }

  // Images above the form can finish loading during the first smooth scroll.
  const scrollCleanup = useRef(null);
  useEffect(() => () => scrollCleanup.current?.(), []);

  function requestQuote(event) {
    event.preventDefault();
    scrollCleanup.current?.();
    const form = document.getElementById('quote');
    if (!form) return;
    const controller = new AbortController();
    const { signal } = controller;
    let idle, limit;
    function stop() {
      controller.abort();
      clearTimeout(idle);
      clearTimeout(limit);
      scrollCleanup.current = null;
    }
    function settle() {
      clearTimeout(idle);
      idle = setTimeout(() => {
        const offset = form.getBoundingClientRect().top;
        const header = document.querySelector('.topbar')?.offsetHeight || 0;
        stop();
        if (Math.abs(offset - header) > 4) {
          window.scrollBy({ top: offset - header, behavior: 'smooth' });
        }
      }, 180);
    }
    scrollCleanup.current = stop;
    for (const type of ['wheel', 'keydown', 'touchstart', 'pointerdown']) {
      window.addEventListener(type, stop, { signal, passive: true });
    }
    window.addEventListener('scroll', settle, { signal, passive: true });
    limit = setTimeout(stop, 5000);
    onQuote();
  }

  function endSwipe(event) {
    if (!touch.current) return;
    const dx = event.changedTouches[0].clientX - touch.current.clientX;
    const dy = event.changedTouches[0].clientY - touch.current.clientY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) select(active + (dx < 0 ? 1 : -1));
    touch.current = null;
  }

  return (
    <section className="pbw-slider" id="top" aria-label="Paper bag collections" aria-roledescription="carousel">
      <div className="showcase" tabIndex={0} onKeyDown={onKeyDown} aria-label="Space to pause or play, arrow keys to change slides"
        onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null; }}
        onTouchCancel={() => { touch.current = null; }} onTouchEnd={endSwipe}>
        {slides.map((s, i) => {
          const factory = i === 0;
          const Heading = factory ? 'h1' : 'h2';
          const options = s.id === '04-boutique';
          const state = i === active ? 'current' : i === previous ? 'past' : '';
          return (
            <article key={s.id} style={s.style} className={`scene ${factory ? 'factory' : 'product'} ${state}`}
              aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`} aria-hidden={i !== active}>
              <figure>
                <img src={`/assets/images/pbw-banner/${s.id}.webp`} width="1920" height="800" draggable={false}
                  alt={s.alt} fetchpriority={factory ? 'high' : 'low'} decoding="async" />
              </figure>
              <div className="heading">
                <div className="tag">{s.label}</div>
                <Heading className="headline">{s.title}<em>{s.subtitle}</em></Heading>
              </div>
              <div className="info">
                <p className={factory ? 'hero-copy' : 'description'}>{s.description}</p>
                {factory && (
                  <ul className="hero-points">
                    <li><CircleCheck size={17} /> Free structural advice and digital mockups</li>
                    <li><CircleCheck size={17} /> Paper, handles and finishes in one place</li>
                  </ul>
                )}
                <div className="hero-actions" onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
                  onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(true); }}
                  onPointerLeave={() => setHover(false)}>
                  <a className="button primary" tabIndex={i === active ? 0 : -1} href={options ? '/paper-bag-selection.html' : '#quote'}
                    onClick={options ? undefined : requestQuote}>
                    {s.action}{factory ? <ArrowUpRight size={18} /> : <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7" /></svg>}
                  </a>
                  <a className="button button-whatsapp" tabIndex={i === active ? 0 : -1}
                    href="https://wa.me/8613760699327?text=Hello%20Paper%20Bag%20Works%2C%20I%20would%20like%20to%20inquire%20about%20custom%20paper%20bag%20production."
                    target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
                    <MessageCircle size={18} /> WhatsApp <ArrowUpRight size={16} />
                  </a>
                </div>
                {factory && (
                  <div className="hero-pills" aria-label="Service highlights">
                    <div><strong>100+</strong><span>Low MOQ options</span></div>
                    <div><strong>HD PRINT</strong><span>Full color HD printing</span></div>
                    <div><strong>5 DAYS</strong><span>Fast production lead time</span></div>
                    <div><strong>PREMIUM</strong><span>Superior quality grade</span></div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
