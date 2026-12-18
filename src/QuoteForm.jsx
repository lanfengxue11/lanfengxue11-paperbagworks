import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, LoaderCircle, Paperclip } from 'lucide-react';

const recipient = 'linyun@bomballoon.com';
const formEndpoint = 'https://formsubmit.co/' + recipient;
const maxBytes = 10_000_000;

function warmConnection() {
  if (document.querySelector('link[rel="preconnect"][href="https://formsubmit.co"]')) return;
  const link = document.createElement('link');
  link.rel = 'preconnect';
  link.href = 'https://formsubmit.co';
  link.crossOrigin = 'anonymous';
  document.head.append(link);
}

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

export default function QuoteForm({ prefilledNote = '', setPrefilledNote }) {
  const [status, setStatus] = useState('idle');
  const [revision, setRevision] = useState(0);
  const [frameKey, setFrameKey] = useState(0);
  const pending = useRef(null);
  const busy = ['sending', 'uploading', 'verification'].includes(status);

  useEffect(() => () => {
    clearTimeout(pending.current?.timer);
    pending.current?.controller.abort();
    pending.current = null;
  }, []);

  function finish(request, result) {
    if (!request || pending.current !== request) return;
    clearTimeout(request.timer);
    pending.current = null;
    if (request.upload) setFrameKey(value => value + 1);
    if (result === 'success') {
      setPrefilledNote?.('');
      setRevision(value => value + 1);
    }
    setStatus(result);
  }

  // Only the same-origin return page confirms a file submission.
  function onFrameLoad(event) {
    const request = pending.current;
    if (!request?.upload) return;
    const doc = event.currentTarget.contentDocument;
    if (!doc) {
      setStatus('verification');
    } else if (doc.URL !== 'about:blank') {
      const url = new URL(doc.URL);
      const received = /^\/quote-received(\.html)?$/.test(url.pathname)
        && doc.title === 'Quote received | Paper Bag Works';
      finish(request, received ? 'success' : 'error');
    }
  }

  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const upload = Boolean(form.elements.attachment.files.length);
    const request = { upload, controller: new AbortController() };
    pending.current = request;
    request.timer = setTimeout(() => {
      request.controller.abort();
      finish(request, 'error');
    }, upload ? 180000 : 45000);

    try {
      if (upload) {
        // Keep FormSubmit's native multipart handling, including any CAPTCHA.
        form.elements._next.value = location.origin + '/quote-received.html';
        form.submit();
        setStatus('uploading');
        return;
      }
      const body = new FormData(form);
      body.delete('attachment');
      body.delete('_next');
      setStatus('sending');
      const response = await fetch('https://formsubmit.co/ajax/' + recipient, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body,
        signal: request.controller.signal
      });
      const data = await response.json();
      const accepted = response.ok && (data.success === true || data.success === 'true');
      finish(request, accepted ? 'success' : 'error');
    } catch {
      finish(request, 'error');
    }
  }

  return (
    <form className="quote-form" action={formEndpoint} method="post"
      encType="multipart/form-data" target="quote-result" onSubmit={submit}
      onFocus={warmConnection} onChange={() => { if (!busy) setStatus('idle'); }}>
      <style>{`
        .quote-fields { display: grid; gap: 15px; min-width: 0; border: 0; padding: 0; margin: 0; }
        .quote-form .form-submit:disabled { cursor: wait; opacity: .85; transform: none; }
        .quote-form .form-submit.sent { cursor: default; opacity: 1; }
        .quote-form iframe { width: 100%; height: 410px; border: 1px solid var(--eco-line); }
        .quote-form .form-feedback a { text-decoration: underline; overflow-wrap: anywhere; }
        .quote-form .form-feedback[role=alert] { color: #8b2727; background: #fff5f5; border-color: #efcbcb; }
        @media (prefers-reduced-motion: no-preference) {
          .quote-spinner { animation: quote-spin 1s linear infinite; }
          @keyframes quote-spin { to { transform: rotate(360deg); } }
        }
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
      <input type="hidden" name="_next" />
      <input type="hidden" name="_subject" value="New Inquiry from Paper Bag Works Website" />
      <input type="text" name="_honey" hidden autoComplete="off" tabIndex={-1} />
      <fieldset className="quote-fields" key={revision} disabled={busy}>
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
      </fieldset>
      <button className={status === 'success' ? 'button form-submit sent' : 'button form-submit'}
        type="submit" disabled={busy || status === 'success'} aria-live="polite">
        {busy ? <><LoaderCircle className="quote-spinner" size={17} aria-hidden="true" />
          {status === 'sending' ? 'Sending inquiry…' : status === 'uploading' ? 'Sending inquiry and file…' : 'Check submission below'}
        </> : status === 'success' ? <><Check size={17} /> Inquiry sent</>
          : status === 'error' ? 'Try again' : <>Get a free quote &amp; mockup <ArrowUpRight size={17} /></>}
      </button>
      {status === 'success' && (
        <div className="form-feedback" role="status">
          <Check size={18} aria-hidden="true" /> Thank you! We received your inquiry and will email you within 24 hours.
        </div>
      )}
      {status === 'error' && (
        <div className="form-feedback" role="alert">
          <span>We couldn’t confirm your submission. Your details are still here. Try again or email <a href={'mailto:' + recipient}>{recipient}</a>.</span>
        </div>
      )}
      {status === 'verification' && (
        <div className="form-feedback" role="status">
          <span>Complete any verification below. If it doesn’t load, email <a href={'mailto:' + recipient}>{recipient}</a>.</span>
          <button type="button" onClick={() => finish(pending.current, 'error')}>Cancel</button>
        </div>
      )}
      <iframe name="quote-result" title="Inquiry verification" hidden={status !== 'verification'}
        onLoad={onFrameLoad} key={'frame-' + frameKey} />
    </form>
  );
}
