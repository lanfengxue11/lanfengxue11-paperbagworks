import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, Clock3, PackageOpen } from 'lucide-react';
import QuoteForm from './QuoteForm';
import './styles.css';
import ContactPanel from './ContactPanel';
import './quote-page.css';

function QuotePage() {
  const product = new URLSearchParams(window.location.search).get('product')?.trim();
  const note = product && product.length <= 120 ? `Inquiring about: ${product}` : '';
  return (
    <>
      <header className="request-header">
        <div>
          <a className="brand" href="/" aria-label="Paper Bag Works home">
            <img className="brand-icon" src="/assets/images/paper-bag-works-icon.svg" alt="" />
            <span><strong>PAPER</strong><em>BAG WORKS</em><small>Custom Paper Packaging</small></span>
          </a>
          <a className="text-link" href="/factory.html"><ArrowLeft size={16} /> Factory</a>
          <ContactPanel onQuotePage />
        </div>
      </header>
      <main className="request-layout">
        <div className="request-intro">
          <span className="eyebrow"><PackageOpen size={18} /> Custom paper bags</span>
          <h1>Request a sample <i>&amp; quote</i></h1>
          <p>Tell us what you’re packing and how many bags you need. We’ll suggest paper, handles and finishes to suit your product.</p>
          <div className="request-reply"><Clock3 size={17} /> We’ll email you within 24 hours.</div>
        </div>
        <QuoteForm prefilledNote={note} />
      </main>
    </>
  );
}

createRoot(document.getElementById('quote-root')).render(<QuotePage />);
