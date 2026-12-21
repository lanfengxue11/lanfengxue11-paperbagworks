import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, FilePenLine, ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import { quoteLink } from './ContactPanel';
import './factory.css';
import CompanyProfile, { CoreAdvantages } from './CompanyProfile';
import './filmstrip.css';

const photos = [
  {
    file: 'floor',
    title: 'Production floor',
    alt: 'An operator moving paper between stacks of sheets on the factory floor in Guangdong',
  },
  {
    file: 'plates',
    title: 'Artwork & plate making',
    alt: 'A technician at the computer-to-plate machine',
    copy: 'We lay your artwork over the cutting template to keep logos clear of folds and handle holes. Once you approve the layout, we prepare the printing plates.',
  },
  {
    file: 'press',
    title: 'Offset printing',
    alt: 'Offset printing press and a stack of paper ready to feed into the machine',
    copy: 'The same ink looks different on brown kraft and white paper. We check the print on your chosen stock against the approved color reference.',
  },
  {
    file: 'cutting',
    title: 'Finishing & cutting',
    alt: 'An operator setting up a sheet processing machine',
    copy: 'We add your chosen finish, such as foil or embossing, then cut and crease the sheets. The crease lines guide the folds that form the sides and base.',
  },
  {
    file: 'check',
    title: 'Print inspection',
    alt: 'A press operator checking a printed sheet under a light',
  },
  {
    file: 'assembly',
    title: 'Hand assembly',
    alt: 'The team working at assembly tables with blue sorting bins',
  },
  {
    file: 'dispatch',
    title: 'Packing & dispatch',
    alt: 'Cartons wrapped and stacked on blue pallets in the dispatch area',
  },
];

const imageUrl = photo => '/assets/images/factory-tour/' + photo.file + '.webp';
const tourStops = [
  ['floor', 'Production floor', '56%'],
  ['plates', 'Plate making', '36%'],
  ['press', 'Offset printing', '63%'],
  ['rollers', 'Sheet processing', '46%', 'Operator checking printed sheets at a roller station'],
  ['cutting', 'Finishing line', '54%'],
  ['feed', 'Paper feeding', '64%', 'Paper moving through the feed rollers'],
  ['stack', 'Sheet handling', '55%', 'A stack of sheets inside the production equipment'],
  ['check', 'Print inspection', '54%'],
  ['assembly', 'Hand assembly', '60%'],
  ['sheets', 'Printed sheets', '65%', 'Printed sheets and pallet loads on the workshop floor'],
  ['dispatch', 'Packing & dispatch', '56%'],
].map(([file, title, position, alt]) => ({
  file, title, position, alt: alt || photos.find(photo => photo.file === file).alt,
}));

function Banner({ openPhoto }) {
  const [active, setActive] = useState(0);
  const track = useRef(null);
  const touch = useRef(null);
  const selected = tourStops[active];
  const total = tourStops.length;

  function select(i, focus = false) {
    const next = (i + total) % total;
    setActive(next);
    const rail = track.current;
    const thumb = rail.children[next];
    if (focus) thumb.focus({ preventScroll: true });
    if (rail.scrollWidth > rail.clientWidth) {
      rail.scrollTo({ left: thumb.offsetLeft - (rail.clientWidth - thumb.offsetWidth) / 2,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  }

  function navigate(e) {
    const keys = {ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: total - 1};
    if (!Object.hasOwn(keys, e.key)) return;
    e.preventDefault();
    select(keys[e.key], true);
  }

  return (
    <section className="tour-cover" aria-label="Factory tour">
      <div className="tour-frame" id="tour-frame"
        onTouchStart={e => {touch.current = e.touches.length === 1 ? e.touches[0] : null;}}
        onTouchEnd={e => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.clientX;
          const dy = e.changedTouches[0].clientY - touch.current.clientY;
          touch.current = null;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) select(active + (dx < 0 ? 1 : -1));
        }}>
        {tourStops.map((stop, i) => (
          <img key={stop.file} src={imageUrl(stop)} alt={stop.alt} aria-hidden={active !== i}
            className={active === i ? 'displayed' : ''} style={{objectPosition: '50% ' + stop.position}}
            fetchpriority={i === 0 ? 'high' : 'low'} />
        ))}
        <button className="tour-caption" type="button" onClick={() => openPhoto(selected)}
          aria-label={'View full photo of ' + selected.title}>
          <span aria-live="polite" aria-atomic="true">
            <b>{String(active + 1).padStart(2, '0')} <em>/ {total}</em></b>
            {selected.title}
          </span>
          <Expand size={17} aria-hidden="true" />
        </button>
      </div>
      <div className="tour-wrap">
        <span className="eyebrow"><MapPin size={16} /> Guangdong, China</span>
        <h1>Inside our<br /><i>paper bag factory</i></h1>
        <p>Follow a custom paper bag from the first printed sheet to the last carton on the pallet.</p>
        <div className="tour-actions">
          <FactoryWhatsApp />
          <a {...quoteLink}><FilePenLine size={16} /> Request a sample <ArrowUpRight size={16} /></a>
        </div>
      </div>
      <div className="filmstrip" role="group" aria-label="Choose a factory photo">
        <div className="filmstrip-inner">
          <button className="film-arrow" type="button" onClick={() => select(active - 1)} aria-label="Previous banner photo"><ChevronLeft size={20} /></button>
          <div className="film-track" ref={track} onKeyDown={navigate}>
            {tourStops.map((stop, i) => (
              <button type="button" key={stop.file} className="film-thumb" aria-pressed={i === active}
                aria-controls="tour-frame" aria-label={'Show ' + stop.title} title={stop.title}
                tabIndex={active === i ? 0 : -1} onClick={() => select(i)}>
                <img src={imageUrl(stop)} alt="" draggable="false" />
              </button>
            ))}
          </div>
          <button className="film-arrow" type="button" onClick={() => select(active + 1)} aria-label="Next banner photo"><ChevronRight size={20} /></button>
        </div>
      </div>
    </section>
  );
}


function FactoryWhatsApp() {
  return (
    <a className="button factory-whatsapp"
      href="https://wa.me/8613760699327?text=Hello%20Paper%20Bag%20Works%2C%20I%20would%20like%20to%20inquire%20about%20custom%20paper%20bag%20production."
      target="_blank" rel="noopener noreferrer" aria-label="Chat with Paper Bag Works on WhatsApp">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3.6 17.1a10 10 0 1 1 3.7 3.6L2 22l1.6-4.9Z" stroke="currentColor" strokeWidth="1.85" strokeLinejoin="round" />
        <path d="M8.2 6.6c-.4 0-.8.2-1.1.6-.5.5-1 1.3-1 2.4 0 1.6 1.1 3.2 2.4 4.6 1.8 2 4.7 3.6 6.8 3.6 1.1 0 2.4-.8 2.7-1.8.1-.5.2-1.1 0-1.3l-2.9-1.4c-.3-.1-.5-.1-.7.2l-1.1 1.3c-.2.2-.4.2-.7.1a8.6 8.6 0 0 1-3.7-3.3c-.1-.3-.1-.4.1-.6l.9-1.1c.2-.2.2-.5.1-.7L9 6.9c-.1-.3-.4-.3-.8-.3Z" fill="currentColor" />
      </svg>
      WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export default function FactoryPage() {
  const gallery = useRef(null);
  const [index, setIndex] = useState(0);
  const current = tourStops[index];

  function openPhoto(photo) {
    setIndex(tourStops.findIndex(stop => stop.file === photo.file));
    gallery.current.showModal();
  }

  function move(step) {
    setIndex(i => (i + step + tourStops.length) % tourStops.length);
  }

  function photoButton(photo) {
    return (
      <button className="tour-photo" type="button" aria-label={'Enlarge photo of ' + photo.title} onClick={() => openPhoto(photo)}>
        <img src={imageUrl(photo)} alt={photo.alt} loading="lazy" />
        <span><Expand size={16} /></span>
      </button>
    );
  }

  return (
    <main className="tour" id="main">
      <Banner openPhoto={openPhoto} />

      <CompanyProfile />

      <section className="tour-wrap tour-section" id="production">
        <span className="eyebrow">On the production floor</span>
        <h2>From artwork to <i>printed sheets</i></h2>
        <div className="tour-grid">
          {photos.slice(1, 4).map((photo, i) => (
            <article key={photo.file}>
              {photoButton(photo)}
              <h3><span>0{i + 1}</span>{photo.title}</h3>
              <p>{photo.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="tour-quality">
        <div className="tour-wrap tour-section">
          {photoButton(photos[4])}
          <div>
            <span className="eyebrow">Quality control</span>
            <h2>What we <i>check</i></h2>
            <dl>
              <dt>Before production</dt>
              <dd>We send you a physical sample to approve. Try it with your product to check the fit, handle length and logo placement.</dd>
              <dt>At the press</dt>
              <dd>We compare printed sheets with the approved proof, checking color, fine lettering and the alignment of each ink layer.</dd>
              <dt>Before packing</dt>
              <dd>We inspect the folds, glued seams and handle attachments, then check the finished bags against your order.</dd>
            </dl>
          </div>
        </div>
      </section>

      <section className="tour-wrap tour-section">
        <span className="eyebrow">Assembly &amp; dispatch</span>
        <h2>From the workbench to <i>your door</i></h2>
        <div className="tour-grid tour-pair">
          <article>
            {photoButton(photos[5])}
            <h3>Folding &amp; handle fitting</h3>
            <p>We fold the side panels, glue the base and fit the handles. For ribbon and rope styles, the team checks that both handles sit evenly when you lift the bag.</p>
          </article>
          <article>
            {photoButton(photos[6])}
            <h3>Packing &amp; shipping</h3>
            <p>We pack the bags flat in cartons and wrap pallet loads for transit. Share your destination and delivery date so we can compare sea freight and air express for your order.</p>
          </article>
        </div>
      </section>

      <CoreAdvantages />

      <section className="tour-end">
        <div className="tour-wrap tour-section">
          <span className="eyebrow">Sample &amp; quotation</span>
          <h2>Want to see <i>a sample?</i></h2>
          <p>Tell us your product dimensions, quantity and printing requirements. We’ll recommend a paper weight, handle and finish for your bag.</p>
          <a className="button primary" {...quoteLink}>
            <FilePenLine size={19} /> Request a sample &amp; quote <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      <dialog ref={gallery} className="tour-gallery" aria-label="Factory photographs"
        onClick={e => { if (e.target === gallery.current) gallery.current.close(); }}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') move(-1);
          if (e.key === 'ArrowRight') move(1);
        }}>
        <button type="button" aria-label="Close gallery" onClick={() => gallery.current.close()}><X /></button>
        <img src={imageUrl(current)} alt={current.alt} />
        <div>
          <button type="button" aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft /></button>
          <span aria-live="polite">{index + 1} / {tourStops.length} &nbsp; {current.title}</span>
          <button type="button" aria-label="Next photo" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </dialog>
    </main>
  );
}
