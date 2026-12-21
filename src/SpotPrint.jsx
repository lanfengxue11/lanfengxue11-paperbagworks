import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import kraft from './assets/images/kraft-spot-print.webp';
import './spot-print.css';

const colors = [
  ['Forest', '#144c39'],
  ['Tangerine', '#f07935'],
  ['Olive', '#84a366'],
  ['Gold', '#f4bd4c'],
  ['Terracotta', '#bc4d38'],
  ['Coastal blue', '#6c9fb0'],
];

function BagPrint() {
  return (
    <svg className="ink-art" viewBox="0 0 1536 1024" aria-hidden="true">
      <defs>
        <clipPath id="ink-vista"><path d="M45 237V124A115 115 0 0 1 275 124V237Z"/></clipPath>
        <path id="ink-cypress" d="M0 0C-4-18-16-4-14-50C-12-82-4-113 0-127C6-104 13-76 13-47C15-12 6-16 2 0Z"/>
        <path id="ink-bird" d="M0 0Q9-1 14 4Q20-4 30-5Q20-1 14 8Q9 3 0 0"/>
        <g id="ink-landscape" fill="var(--c1)">
          <g clipPath="url(#ink-vista)">
            <g fill="var(--c2)"><circle cx="181" cy="92" r="40"/></g>
            <path fill="var(--c6)" d="M40 150L65 136L85 143L113 130L132 131L160 122L175 124L203 111L219 116L246 102L278 108V146Q213 135 192 151L45 179Z"/>
            <path fill="var(--c4)" d="M44 153Q92 138 158 151Q220 127 277 130V205H44Z"/>
            <path fill="var(--c3)" d="M44 166Q105 136 202 178Q256 190 288 186V247H44Z"/>
            <path fill="var(--c5)" d="M115 232Q186 168 285 156V246H115Z"/>
            <path d="M45 197Q123 170 217 236H45ZM225 237Q188 207 142 193Q192 199 246 237ZM257 237Q230 214 200 201Q253 215 274 237ZM222 196Q254 198 279 217V225Q250 204 222 196M232 185Q255 184 276 192V201Q251 190 232 185"/>
            <path d="M207 175Q223 150 248 150T280 149V186Q247 181 207 175" fill="var(--c3)"/>
            <use href="#ink-cypress" transform="translate(106 173) scale(.88 1.01)"/>
            <use href="#ink-cypress" transform="translate(79 179) scale(.75 .74)"/>
            <use href="#ink-cypress" transform="translate(130 171) scale(.62 .62)"/>
            <use href="#ink-cypress" transform="translate(237 156) scale(.52 .52)"/>
            <use href="#ink-cypress" transform="translate(254 156) scale(.4 .4)"/>
            <use href="#ink-bird" transform="translate(132 47) scale(.72)"/>
            <use href="#ink-bird" transform="translate(152 35) scale(.52)"/>
            <use href="#ink-bird" transform="translate(226 75) scale(.55)"/>
          </g>
          <path d="M38 244V124a122 122 0 0 1 244 0V244Z" stroke="var(--c1)" strokeWidth="2" fill="none"/>
          <text x="162" y="320" textAnchor="middle" fontFamily="Georgia,serif" fontSize="78" letterSpacing="-2" textLength="315" lengthAdjust="spacingAndGlyphs">TERRA</text>
          <text x="162" y="356" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="14" fontWeight="bold" letterSpacing="5.5">OLIVE ESTATE</text>
        </g>
      </defs>
      <use href="#ink-landscape" transform="translate(241 395) scale(1.14)"/>
      <use href="#ink-landscape" transform="translate(893 395) scale(1.14)"/>
    </svg>
  );
}

export default function SpotPrint() {
  const [count, setCount] = useState(4);
  const selected = colors.slice(0, count);
  // On one- and two-color bags the trees and hills share the base ink.
  const inks = selected.map(([, hex]) => hex);
  const layers = {
    '--c1': inks[0], '--c2': inks[1] || inks[0], '--c3': inks[2] || inks[0],
    '--c4': inks[3] || 'transparent', '--c5': inks[4] || 'transparent', '--c6': inks[5] || 'transparent',
  };

  return (
    <section className="ink-demo" id="printing" aria-labelledby="ink-title" style={layers}>
      <div className="ink-content">
        <div className="ink-intro">
          <div className="ink-eyebrow">Pantone spot printing</div>
          <h3 id="ink-title">1 to 6 spot colors<br /><i>on kraft paper.</i></h3>
          <p>Compare the same design on brown and white kraft. Choose how many ink colors to print.</p>
        </div>
        <div className="ink-choice">
          <div className="ink-label">
            <b>Number of colors</b>
            <span className="ink-swatches" aria-hidden="true">
              {selected.map(([name, color]) => <span key={name} title={name} style={{ background: color }} />)}
            </span>
          </div>
          <div className="ink-buttons" role="group" aria-label="Number of spot colors">
            {colors.map(([name], i) => (
              <button key={name} type="button" aria-pressed={count === i + 1}
                aria-label={i === 0 ? '1 spot color' : (i + 1) + ' spot colors'}
                onClick={() => setCount(i + 1)}>{i + 1}</button>
            ))}
          </div>
        </div>
        <div className="ink-next">
          <p aria-live="polite" className="ink-caption">
            {count === 1 ? '1 color' : count + ' colors'} · {selected.map(([name]) => name).join(', ')}
          </p>
          <a href="/paper-bag-selection#printing" target="_blank" rel="noopener">
            Explore printing options <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="ink-stage">
        <figure>
          <img src={kraft} loading="lazy" decoding="async" width="1536" height="1024"
            alt="A brown kraft bag and a white kraft bag with matching olive grove designs" />
          <BagPrint />
          <figcaption><span>Brown kraft</span><span>White kraft</span></figcaption>
        </figure>
        <small className="ink-note">Screen preview only. Confirm colors with a printed sample.</small>
      </div>
    </section>
  );
}
