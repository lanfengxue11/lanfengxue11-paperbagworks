import React from 'react';
import { ArrowUpRight, FilePenLine, Headset, Mail, MessageCircle, Phone, X } from 'lucide-react';
import './contact-panel.css';

export const quoteLink = {
  href: '/request-a-quote.html',
  target: '_blank',
  rel: 'noopener noreferrer',
  title: 'Open the sample and quote form in a new tab',
};

export default function ContactPanel({ onQuotePage = false }) {
  return (
    <div className={onQuotePage ? 'pbw-contact in-header' : 'pbw-contact floating'}>
      <button className="pbw-help" type="button" popovertarget="factory-contact"
        aria-label="Contact Paper Bag Works" aria-haspopup="dialog">
        <Headset size={onQuotePage ? 19 : 23} aria-hidden="true" />
        <span>{onQuotePage ? 'Help' : 'Contact us'}</span>
      </button>
      <div id="factory-contact" popover="auto" role="dialog" aria-labelledby="factory-contact-heading">
        <div className="pbw-contact-heading">
          <div>
            <small>Paper Bag Works</small>
            <h2 id="factory-contact-heading">How can we help?</h2>
          </div>
          <button type="button" popovertarget="factory-contact" popovertargetaction="hide" aria-label="Close contact panel"><X size={20} /></button>
        </div>
        <div className="pbw-contact-links" onClick={event => {
          if (event.target.closest('a')) document.getElementById('factory-contact').hidePopover();
        }}>
          <a href="https://wa.me/8613760699327?text=Hello%20Paper%20Bag%20Works%2C%20I%20have%20a%20question%20about%20custom%20paper%20bags." target="_blank" rel="noreferrer">
            <MessageCircle /><span>WhatsApp<small>Chat with our team</small></span><ArrowUpRight />
          </a>
          <a href="tel:+8613760699327"><Phone /><span>Call us<small>+86 137 6069 9327</small></span><ArrowUpRight /></a>
          <a href="mailto:1@paperbagworks.com"><Mail /><span>Email us<small>1@paperbagworks.com</small></span><ArrowUpRight /></a>
          {!onQuotePage && (
            <a className="button primary" {...quoteLink}>
              <FilePenLine size={18} /> Request a sample &amp; quote <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
