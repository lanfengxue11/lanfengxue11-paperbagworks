import React, { useRef, useState } from 'react';
import { ArrowUpRight, Paperclip } from 'lucide-react';

const formEndpoint = 'https://formsubmit.co/linyun@bomballoon.com';
const maxBytes = 10_000_000;

function ArtworkAttachment() {
  const input = useRef(null);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');

  function validateFile() {
    const file = input.current.files[0];
    let message = '';
    if (file && !/\.(pdf|png|jpe?g)$/i.test(file.name)) {
      message = 'Please choose a PDF, JPG or PNG file.';
    } else if (file && !file.size) {
      message = 'This file is empty. Please choose another file.';
    } else if (file && file.size > maxBytes) {
      message = 'Please choose a file up to 10 MB or remove it to continue.';
    }
    input.current.setCustomValidity(message);
    setFileName(file?.name || '');
    setError(message);
  }

  function removeFile() {
    input.current.value = '';
    validateFile();
    input.current.focus();
  }

  return (
    <div className="quote-artwork">
      <label htmlFor="quote-file">Logo, artwork or reference photo (optional)</label>
      <div className="quote-file-row">
        <div className="quote-file-picker">
          <span aria-hidden="true"><Paperclip size={15} />{fileName ? 'Change file' : 'Choose file'}</span>
          <span aria-hidden="true" title={fileName}>{fileName || 'No file selected'}</span>
          <input
            id="quote-file"
            ref={input}
            type="file"
            name="attachment"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={validateFile}
            aria-invalid={Boolean(error)}
            aria-describedby="quote-file-help"
          />
        </div>
        {fileName && <button type="button" onClick={removeFile}>Remove</button>}
      </div>
      <div id="quote-file-help" aria-live="polite">
        {error ? <span role="alert">{error}</span> : 'One PDF, JPG or PNG file up to 10 MB.'}
      </div>
    </div>
  );
}

export default function QuoteForm({ prefilledNote = '' }) {
  return (
    <form className="quote-form" action={formEndpoint} method="post" encType="multipart/form-data">
      <style>{`
        .quote-form, .quote-form .form-row, .quote-form label, .quote-form select,
        .quote-form input, .quote-artwork { min-width: 0; }
        .quote-artwork { display: grid; gap: 8px; font-size: 13px; color: var(--muted); }
        .quote-file-row { display: flex; align-items: center; gap: 10px; }
        .quote-file-picker {
          display: flex; align-items: center; position: relative; flex: 1; min-width: 0;
          padding: 7px; border: 1px solid var(--eco-line); border-radius: 6px; background: #fbfdfb;
        }
        .quote-file-picker input[type=file] {
          position: absolute; inset: 0; height: 100%; opacity: 0; cursor: pointer;
        }
        .quote-file-picker span:first-child {
          display: flex; align-items: center; gap: 7px; flex-shrink: 0;
          font-weight: 650; color: var(--eco); background: var(--eco-tint);
          border: 1px solid var(--eco-line); border-radius: 4px; cursor: pointer;
          padding: 7px 12px; margin-right: 12px;
        }
        .quote-file-picker span + span { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
        .quote-file-picker:hover span:first-child { background: var(--eco-line); }
        .quote-file-picker:focus-within { outline: 2px solid var(--eco); outline-offset: 2px; }
        .quote-file-row button { padding: 10px 0; border: none; background: none;
          color: var(--eco); text-decoration: underline; cursor: pointer; }
        .quote-artwork [role=alert] { color: #9b1c1c; }
      `}</style>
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
      <label>Delivery country (optional)<input name="delivery_country" placeholder="Country and postal code" /></label>
      <label>Size and finish requirements
        <textarea
          name="requirements"
          rows="3"
          defaultValue={prefilledNote}
          placeholder="e.g. 280 × 280 × 150 mm, 120g brown kraft, custom logo printing, twisted paper handles..."
        />
      </label>
      <ArtworkAttachment />
      <button className="button form-submit" type="submit">
        Get a free quote &amp; mockup <ArrowUpRight size={17} />
      </button>
    </form>
  );
}
