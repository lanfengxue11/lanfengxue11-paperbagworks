import React, { useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';

const endpoint = 'https://formspree.io/f/xbglpvyr';

export default function QuoteForm({ prefilledNote = '', setPrefilledNote }) {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const busy = status === 'sending';

  async function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const body = new FormData(form);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    setStatus('sending');
    setError('');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body,
        signal: controller.signal
      });
      const data = await response.json();
      if (!response.ok || data.ok === false || data.errors?.length) {
        setError(data.errors?.map(item => item.message).join(' ') || 'Please try again or contact us on WhatsApp.');
        setStatus('error');
        return;
      }
      form.reset();
      setPrefilledNote?.('');
      setStatus('success');
    } catch {
      setError('We couldn’t confirm your inquiry. Please try again or contact us on WhatsApp.');
      setStatus('error');
    } finally {
      clearTimeout(timer);
    }
  }

  return (
    <form className="quote-form" action={endpoint} method="post" onSubmit={handleSubmit}
      onChange={() => { if (!busy) setStatus('idle'); }}>
      <style>{`
        @media (min-width: 769px) { .quote-card > .quote-form { align-self: center; } }
        .quote-form, .quote-form .form-row, .quote-form label,
        .quote-form select, .quote-form input { min-width: 0; }
        .quote-fields { display: grid; gap: 15px; min-width: 0; border: 0; padding: 0; margin: 0; }
        .quote-form .form-submit:disabled { cursor: wait; opacity: .85; }
        .quote-form [role=alert] { color: #8b2727; background: #fff5f5; border-color: #efcbcb; }
      `}</style>
      <fieldset className="quote-fields" disabled={busy}>
        <input type="hidden" name="_subject" value="New Inquiry from Paper Bag Works Website" />
        <div className="form-row">
          <label>Your name<input name="name" required placeholder="e.g. Alex" /></label>
          <label>Company / brand (optional)<input name="company" placeholder="Brand name" /></label>
        </div>
        <div className="form-row">
          <label>Email address<input name="email" required type="email" placeholder="name@brand.com" /></label>
          <label>Phone / WhatsApp<input name="phone" placeholder="+1 / +86..." /></label>
        </div>
        <div className="form-row">
          <label>Bag type
            <select name="bag_type" defaultValue={prefilledNote ? "Custom Bespoke Bag / Not sure yet" : ""}>
              <option value="" disabled>Select a bag category</option>
              <option value="Sourdough & Artisan Bread Bags">Sourdough &amp; Artisan Bread Bags</option>
              <option value="Food & Beverage Takeaway Bags">Food &amp; Beverage Takeaway Bags</option>
              <option value="Pure & Natural Wellness Bags">Pure &amp; Natural Wellness Bags</option>
              <option value="E-Commerce & Retail Shipping Bags">E-Commerce &amp; Retail Shipping Bags</option>
              <option value="Luxury Gift & Bow Tie Bags">Luxury Gift &amp; Bow Tie Bags</option>
              <option value="Fashion & Apparel Bags">Fashion &amp; Apparel Bags</option>
              <option value="Corporate & Exhibition Bags">Corporate &amp; Exhibition Bags</option>
              <option value="Cosmetics & Beauty Bags">Cosmetics &amp; Beauty Bags</option>
              <option value="Jewelry & Luxury Boutique Bags">Jewelry &amp; Luxury Boutique Bags</option>
              <option value="Custom Bespoke Bag / Not sure yet">Custom Bespoke Bag / Other</option>
            </select>
          </label>
          <label>Estimated quantity
            <select name="quantity" defaultValue="100-300">
              <option value="" disabled>Select a quantity</option>
              <option value="100-300">100–300 pieces (Low MOQ)</option>
              <option value="301-499">301–499 pieces</option><option value="500-1000">500–1,000 pieces (Popular Run)</option>
              <option value="1000-3000">1,000–3,000 pieces (Wholesale)</option>
              <option value="3000-5000">3,000–5,000 pieces (Bulk Export)</option>
              <option value="5000+">5,000+ pieces (High Volume Container)</option>
            </select>
          </label>
        </div>
        <label>Size and finish requirements
          <textarea
            name="requirements"
            rows="3"
            defaultValue={prefilledNote}
            placeholder="e.g. 280 × 280 × 150 mm, 120g brown kraft, custom logo printing, twisted paper handles..."
          />
        </label>
      </fieldset>
      <button className="button form-submit" type="submit" disabled={busy} aria-live="polite">
        {busy ? 'Sending inquiry…' : 'Get a free quote & mockup'} <ArrowUpRight size={17} />
      </button>
      {status === 'success' && (
        <div className="form-feedback" role="status">
          <Check size={18} /> Thank you! We received your inquiry and will email you within 24 hours.
        </div>
      )}
      {status === 'error' && (
        <div className="form-feedback" role="alert">
          <X size={18} /> <span>{error}</span>
        </div>
      )}
    </form>
  );
}
