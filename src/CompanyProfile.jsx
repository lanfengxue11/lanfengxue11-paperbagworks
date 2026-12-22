import React from 'react';
import { ArrowUpRight, Check, Handshake, PackageCheck, Printer } from 'lucide-react';
import './company-profile.css';

export default function CompanyProfile() {
  return (
    <section className="company-profile" id="company" aria-labelledby="company-title">
      <div className="tour-wrap tour-section" id="company-profile">
        <div className="profile-intro">
          <div>
            <span className="eyebrow">Our company</span>
            <h2 id="company-title">Made in <i>Guangzhou</i></h2>
            <a className="text-link" href="https://wa.me/8613760699327?text=Hello%20Paper%20Bag%20Works%2C%20can%20I%20order%20500%20custom%20paper%20bags%3F" target="_blank" rel="noreferrer">
              Ask about a small order <ArrowUpRight size={16} />
            </a>
          </div>
          <p>Founded in <strong>2019</strong>, <strong>Boomba International Trading Co., Ltd.</strong> is a paper bag printing and manufacturing company focused on customized paper bag solutions. Our factory is located in Guangzhou, Guangdong Province, China, allowing us to provide flexible and efficient paper bag customization services to customers worldwide.</p>
        </div>
        <div className="profile-topics">
          <article>
            <img className="profile-scene" src="/assets/images/factory-tour/company-print.webp" alt="Color swatches, paper samples and a green paper bag with a cotton handle" width="1024" height="508" loading="lazy" decoding="async" />
            <h3><Printer size={23} strokeWidth={1.6} aria-hidden="true" />Printing &amp; materials</h3>
            <p>We specialize in paper bag printing and support both digital printing and traditional offset printing. Our commonly used materials include kraft paper and white card paper, meeting diverse brand requirements in terms of texture, strength, appearance, and cost. Whether you need a small trial order, brand samples, or bulk purchasing, we can provide suitable printing and production solutions based on your needs.</p>
          </article>
          <article>
            <img className="profile-scene" src="/assets/images/factory-tour/company-packing.webp" alt="A small batch of paper bags being placed in a carton" width="1024" height="510" loading="lazy" decoding="async" />
            <h3><PackageCheck size={23} strokeWidth={1.6} aria-hidden="true" />Small orders &amp; delivery</h3>
            <p>Our key strength lies in small-batch customization and fast delivery. We support custom orders from <strong>100 pieces</strong>, and qualifying orders can be delivered in as fast as <strong>72 hours</strong>. This helps customers reduce inventory pressure, shorten lead times, and purchase paper bags in a more flexible and cost-effective way. By combining digital printing and traditional offset printing, we strive to balance print quality, delivery speed, and cost for our customers.</p>
          </article>
          <article>
            <img className="profile-scene" src="/assets/images/factory-tour/company-service.webp" alt="A consultant and a customer reviewing paper bag samples" width="1024" height="510" loading="lazy" decoding="async" />
            <h3><Handshake size={23} strokeWidth={1.6} aria-hidden="true" />Service &amp; industries</h3>
            <p>Since our establishment, we have remained customer-oriented and focused on print quality, delivery efficiency, and responsive service. Boomba is committed to becoming a reliable paper bag customization partner, providing practical paper bag packaging solutions for retail, food and beverage, apparel, beauty, gifts, events, and other applications.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

const advantages = [
  'Founded in 2019, with a factory in Guangzhou, Guangdong, China',
  'Focused on paper bag printing and customization',
  'Supports digital printing and traditional offset printing',
  'Material options include kraft paper and white card paper',
  'Custom orders from 100 pieces, ideal for small-batch needs',
  'Qualifying orders can be delivered in as fast as 72 hours',
  'Flexible order quantities and responsive service for cost-effective solutions',
];

export function CoreAdvantages() {
  return (
    <section className="profile-advantages tour-wrap tour-section" id="core-advantages" aria-labelledby="advantages-heading">
      <div className="profile-kraft" aria-hidden="true" />
      <div>
        <span className="eyebrow">Why choose Boomba</span>
        <h2 id="advantages-heading">Core <i>Advantages</i></h2>
        <ul>
          {advantages.map(item => (
            <li key={item}><Check size={18} aria-hidden="true" />{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
