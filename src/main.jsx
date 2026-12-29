import SpotPrint from './SpotPrint';
import HomeBanner from './HomeBanner';
import FactoryFilm from './FactoryFilm';
import QuoteForm from './QuoteForm';
import React, { useState } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { ArrowLeft, ArrowUpRight, Check, ChevronDown, CircleCheck, FilePenLine, Layers, Menu, MessageCircle, MoveRight, PackageCheck, Phone, ShieldCheck, ShoppingBag, Sparkles, X } from 'lucide-react';
import ShowcaseSections from './ShowcaseSections';
import { SCENARIO_PAGES } from './scenarioData';
import ScenarioPage from './ScenarioPage';
import ProductsHubPage from './ProductsHubPage';
const brandIcon = '/assets/images/paper-bag-works-icon.svg';
import processWorkflow from './assets/images/custom-manufacturing-process.webp';
import craftShowcase from './assets/images/craftsmanship-atelier-showcase.webp';
import paperComparison from './assets/images/paper-comparison.webp';
import p01 from './assets/images/products/product-01-bakery-takeaway.webp';
import p02 from './assets/images/products/product-02-earthside-kraft-tote.webp';
import p03 from './assets/images/products/product-03-die-cut-kraft-bag.webp';
import p04 from './assets/images/products/product-04-blvck-streetwear-tote.webp';
import p05 from './assets/images/products/product-05-maison-embossed-luxury.webp';
import p06 from './assets/images/products/product-06-lumiere-blush-cosmetic.webp';
import p07 from './assets/images/products/product-07-lamour-ribbon-bow-gift.webp';
import p08 from './assets/images/products/product-08-forest-green-embossed-holiday.webp';
import lifestyle01 from './assets/images/products/hover-01.webp';
import lifestyle02 from './assets/images/products/hover-02.webp';
import lifestyle03 from './assets/images/products/hover-03.webp';
import lifestyle04 from './assets/images/products/hover-04.webp';
import lifestyle05 from './assets/images/products/hover-05.webp';
import lifestyle06 from './assets/images/products/hover-06.webp';
import lifestyle07 from './assets/images/products/hover-07.webp';
import lifestyle08 from './assets/images/products/hover-08.webp';
import finFoil from './assets/images/finishes/foil-stamping.webp';
import finEmboss from './assets/images/finishes/tactile-embossing.webp';
import finUv from './assets/images/finishes/spot-uv.webp';
import finStock from './assets/images/finishes/custom-color-stock.webp';
import finHandles from './assets/images/finishes/cotton-ribbon-handles.webp';
import finLower from './assets/images/finishes/lower-impact-materials.webp';
import './styles.css';
import FactoryPage from './FactoryPage';
import ContactPanel, { quoteLink } from './ContactPanel';

// Configurable Navigation Items
export const NAV_ITEMS = [
  { label: 'Factory', href: '/factory.html' },
  { label: 'Products', href: '/products.html' },
  { 
    label: 'Custom Options', 
    href: '/paper-bag-selection.html',
    children: [
      {
        title: 'Paper Bag Selection',
        subtitle: 'Curated Bag Styles, Handles & Finishes',
        href: '/paper-bag-selection.html',
        tag: 'Overview'
      },
      {
        title: 'Size Options',
        subtitle: 'Substrates, Popular Dimensions & 38 Sizes',
        href: '/size-options.html',
        tag: '38 Sizes'
      }
    ]
  },
  { label: 'Blog', href: '/blog.html' },
  { label: 'FAQ', href: '#faq' },
];

const products = [
  {
    number: '01',
    slug: 'kraft-paper-bags-with-handles',
    tag: 'BAKERY & CAFE · ECO KRAFT',
    title: 'Kraft Paper Bags with Handles',
    image: p01,
    lifestyle: lifestyle01,
    alt: 'Custom Food Grade Brown Kraft Bakery and Coffee Takeaway Paper Bag with Twisted Paper Handle',
    description: 'Food-grade virgin brown kraft paper engineered for hot artisan sourdough loaves, pastry boxes and beverage takeaway with reinforced twisted handles.',
    specs: ['MOQ 100 PCS', '120–150 GSM', 'TWISTED KRAFT'],
    keywords: 'Food-grade kraft bags, bakery takeaway packaging'
  },
  {
    number: '02',
    slug: 'natural-kraft-lifestyle-tote',
    tag: 'ORGANIC · HERB TWILL HANDLE',
    title: 'Heavyweight Kraft Paper Shopping Bags with Cotton Twill Handles',
    image: p02,
    lifestyle: lifestyle02,
    alt: 'Earthside Natural Living Custom Unbleached Brown Kraft Shopping Bag with Cotton Twill Handles',
    description: 'Heavyweight unbleached biodegradable kraft paper with premium herringbone cotton twill ribbon handles for organic skincare and sustainable lifestyle brands.',
    specs: ['MOQ 200 PCS', '180–230 GSM', 'COTTON TWILL'],
    keywords: 'Custom kraft shopping bags, cotton ribbon handle bags'
  },
  {
    number: '03',
    slug: 'die-cut-handle-flat-fold-kraft-bag',
    tag: 'MINIMALIST · FLAT PACK',
    title: 'Minimalist Die-Cut Handle Kraft Bag',
    image: p03,
    lifestyle: lifestyle03,
    alt: 'Kinfolk Bookstore Minimalist Die-Cut Handle Brown Kraft Paper Bag Flat Pack Wholesale',
    description: 'Precision die-cut punch-out handle carrier in natural kraft stock. Space-saving flat-fold design perfect for bookstores, pop-ups, events and retail campaigns.',
    specs: ['MOQ 100 PCS', '140–180 GSM', 'DIE-CUT PUNCH'],
    keywords: 'Die-cut handle paper bags, flat fold retail bags'
  },
  {
    number: '04',
    slug: 'luxury-high-density-apparel-bag',
    tag: 'BOUTIQUE · STREETWEAR',
    title: 'Large White Paper Shopping Bags for Apparel',
    image: p04,
    lifestyle: lifestyle04,
    alt: 'BLVCK Paris Custom Oversized Monochromatic White Art Card Fashion Shopping Bag with Wide Webbing Handles',
    description: 'Extra-large high-density white art card shopping bag with contrast typography, side gusset imprint, and heavy-duty wide grosgrain webbing handles for fashion apparel.',
    specs: ['MOQ 200 PCS', '250–300 GSM', 'WIDE WEBBING'],
    keywords: 'Luxury fashion shopping bags, streetwear apparel packaging'
  },
  {
    number: '05',
    slug: 'embossed-luxury-boutique-bag',
    tag: 'HAUTE COUTURE · SATIN RIBBON',
    title: 'Ivory Boutique Paper Bags with Satin Ribbon Handles',
    image: p05,
    lifestyle: lifestyle05,
    alt: 'Maison Lumiere Paris Luxury Ivory Boutique Paper Bag with Wide Satin Handles',
    description: 'Museum-grade ivory uncoated art card featuring architectural detailing, crisp turn-top hems, and luxury black satin ribbon shoulder handles.',
    specs: ['MOQ 300 PCS', '300–350 GSM', 'SATIN RIBBON'],
    keywords: 'Ivory boutique bags, luxury brand shopping bags'
  },
  {
    number: '06',
    slug: 'rose-gold-foil-cosmetic-bag',
    tag: 'COSMETICS · ROSE GOLD FOIL',
    title: 'Blush Pink Cosmetic Paper Bags with Rose Gold Foil',
    image: p06,
    lifestyle: lifestyle06,
    alt: 'Lumiere Skin Radiance Custom Blush Pink Cosmetic Paper Bag with Rose Gold Hot Foil Stamping',
    description: 'Velvet soft-touch blush pink card adorned with brilliant rose gold metallic hot foil stamping and concealed silk ribbon handles for high-end skincare & perfumes.',
    specs: ['MOQ 300 PCS', '250 GSM CARD', 'CONCEALED SILK'],
    keywords: 'Hot foil stamped gift bags, luxury cosmetic packaging'
  },
  {
    number: '07',
    slug: 'envelope-ribbon-bow-gift-bag',
    tag: 'LUXURY GIFT · BOW TIE CLOSURE',
    title: 'Fold-Over Paper Gift Bags with Satin Ribbon Bows',
    image: p07,
    lifestyle: lifestyle07,
    alt: 'LAmour Paris Luxury Fold-Over Envelope Gift Bag with Black Satin Ribbon Bow Closure',
    description: 'Rigid envelope fold-over flap secured with a hand-tied luxury satin bow knot. Ideal for haute jewelry gifting, designer fragrances, VIP launches and wedding favors.',
    specs: ['MOQ 300 PCS', '300 GSM BOARD', 'SATIN BOW TIE'],
    keywords: 'Gift bags with ribbon, luxury presentation packaging'
  },
  {
    number: '08',
    slug: 'forest-green-embossed-holiday-bag',
    tag: 'HOLIDAY & GALA · GOLD CREST',
    title: 'Forest Green Holiday Paper Gift Bags with Gold Foil',
    image: p08,
    lifestyle: lifestyle08,
    alt: 'Harrods London Forest Green Luxury Holiday Shopping Paper Bag with Gold Foil Crest and Twisted Rope Handles',
    description: 'Deep forest green dyed kraft with precision metallic gold foil crest stamping and gold ribbon or cord handles for gala gifting and holiday luxury campaigns.',
    specs: ['MOQ 300 PCS', '250 GSM STOCK', 'GOLD FOIL CREST'],
    keywords: 'Gold foil paper bags, holiday event gift bags'
  }
];

const materials = [
  {
    icon: '✦',
    image: finFoil,
    title: 'Foil Stamping',
    forText: 'BEST FOR: BEAUTY, JEWELRY, RETAIL',
    copy: 'Give your mark a shifting metallic glow. Fine lines and small type stay crisp and legible.'
  },
  {
    icon: '◈',
    image: finEmboss,
    title: 'Tactile Embossing',
    forText: 'BEST FOR: FRAGRANCE, HOME, LIFESTYLE',
    copy: 'Leave a physical brand memory in the paper with a finish that feels quiet, considered and distinctive.'
  },
  {
    icon: '◉',
    image: finUv,
    title: 'Spot UV',
    forText: 'BEST FOR: TECH, EVENTS, YOUNG BRANDS',
    copy: 'Contrast gloss and matte to create a sharp, modern focal point for logos, graphics and patterns.'
  },
  {
    icon: '▤',
    image: finStock,
    title: 'Custom Color & Stock',
    forText: 'BEST FOR: CHAINS, PUBLISHING, BOUTIQUES',
    copy: 'Match your brand color and tactile direction with a paper stock selected for the full experience.'
  },
  {
    icon: '⚲',
    image: finHandles,
    title: 'Cotton & Ribbon Handles',
    forText: 'BEST FOR: GIFTS, FASHION, SEASONAL EDITIONS',
    copy: 'The handle is more than a load-bearing detail. It is the first touchpoint when someone picks up your bag.'
  },
  {
    icon: '♻',
    image: finLower,
    title: 'Lower-Impact Materials',
    forText: 'BEST FOR: ECO, FOOD, NATURAL BRANDS',
    copy: 'Recycled paper, water-based inks and recyclable structures help reduce unnecessary packaging waste.'
  }
];

const faqs = [
  ['What is the minimum order quantity (MOQ)?', 'Our standard production MOQ starts from 100–300 pieces depending on bag structure, handle type and finish complexity. For fully custom dielines and bespoke sizes, 500–1,000 pieces offer the best per-unit value.'],
  ['Can you match our exact brand Pantone color?', 'Yes. We utilize Heidelberg Speedmaster offset presses with spectral color management to achieve precise Pantone solid coated and uncoated matches across all virgin kraft and art card stocks.'],
  ['How long does sample making and mass production take?', 'Digital dieline proofs are prepared in 24 hours. Physical structural pre-production samples take 3–5 business days. Mass production is completed within 7–12 business days depending on order volume.'],
  ['Do you ship internationally and handle door-to-door logistics?', 'Yes. We provide global export shipping via Sea Freight (DDP/FOB), Air Express (DHL/FedEx/UPS), and rail freight directly to fulfillment centers, retail stores and warehouses worldwide.'],
  ['What file formats do you need for custom artwork?', 'We accept vector artwork files in AI (Adobe Illustrator), PDF, EPS, or high-resolution layered PSD. We also provide free structural blank dieline templates for your designer.'],
  ['Can I request a sample kit before placing a bulk order?', 'Yes. We send curated paper swatch books and finish sample kits so you can feel the exact paper grammage, handle webbing and foil stamping quality before committing.']
];

const newTab = { target: '_blank', rel: 'noopener noreferrer' };

function ProductActions({ title }) {
  const message = encodeURIComponent(`Hello Paper Bag Works, I would like to ask about the ${title}.`);
  return (
    <div className="product-actions">
      <a className="product-whatsapp" href={`https://wa.me/8613760699327?text=${message}`} {...newTab}
        aria-label={`WhatsApp about ${title} (opens in a new tab)`}>
        <MessageCircle size={16} aria-hidden="true" /> WhatsApp
      </a>
      <a className="product-quote" href={`/request-a-quote?product=${encodeURIComponent(title)}`} {...newTab}
        aria-label={`Quick Quote for ${title} (opens in a new tab)`}>
        <FilePenLine size={16} aria-hidden="true" /> Quick Quote
      </a>
    </div>
  );
}

export function App({ isFactory = false }) {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'products-hub', or scenario id
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [bagMenuOpen, setBagMenuOpen] = useState(false);
  const [prefilledNote, setPrefilledNote] = useState('');

  const activeScenario = SCENARIO_PAGES.find((s) => s.id === currentView);

  const closeMenu = () => setMenuOpen(false);

  const navigateToHomeSection = (hash) => {
    setCurrentView('home');
    closeMenu();
    setTimeout(() => {
      if (hash) {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  };

  const homeTab = isFactory ? {} : newTab;
  const homeLink = hash => ({ href: '/' + hash, ...homeTab });

  const handleOpenScenario = (scenarioId) => {
    setCurrentView(scenarioId);
    closeMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProductsHub = () => {
    setCurrentView('products-hub');
    closeMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuoteWithTag = (tag) => {
    setCurrentView('home');
    setPrefilledNote(`Inquiring for: ${tag}`);
    closeMenu();
    setTimeout(() => {
      const el = document.querySelector('#quote');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };


  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="topbar">
        <a 
          className="brand" 
          {...homeLink('#top')}
          aria-label="Paper Bag Works home"
        >
          <img className="brand-icon" src={brandIcon} alt="Paper Bag Works" />
          <span><strong>PAPER</strong><em>BAG WORKS</em><small>Custom Paper Packaging</small></span>
        </a>

        {/* Desktop Nav */}
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a {...homeTab} href="/factory.html" aria-current={isFactory ? 'page' : undefined} onClick={closeMenu}>Factory</a>

          {/* Products (Direct Click to Products Hub - No Dropdown) */}
          <a 
            {...homeTab} href="/products.html"
            className={currentView === 'products-hub' ? 'is-active' : ''}
          >
            Products
          </a>

          {/* Custom Options Dropdown */}
          <div className="nav-dropdown-wrapper">
            <a 
              {...homeTab} href="/paper-bag-selection.html"
              className="nav-dropdown-trigger"
            >
              <span>Custom Options</span>
              <ChevronDown size={13} className="dropdown-caret" />
            </a>
            <div className="nav-dropdown-menu">
              <a {...homeTab} href="/paper-bag-selection.html" className="nav-dropdown-item" onClick={closeMenu}>
                <div className="nav-dropdown-item-header">
                  <span className="nav-dropdown-item-title">Paper Bag Selection</span>
                  <span className="nav-dropdown-item-tag">Overview</span>
                </div>
                <span className="nav-dropdown-item-sub">Curated Bag Styles, Handles &amp; Finishes</span>
              </a>
              <a {...homeTab} href="/size-options.html" className="nav-dropdown-item" onClick={closeMenu}>
                <div className="nav-dropdown-item-header">
                  <span className="nav-dropdown-item-title">Size Options</span>
                  <span className="nav-dropdown-item-tag">38 Sizes</span>
                </div>
                <span className="nav-dropdown-item-sub">Substrates, Popular Dimensions &amp; 38 Sizes</span>
              </a>
            </div>
          </div>

          {/* Blog */}
          <a 
            {...homeTab} href="/blog.html"
          >
            Blog
          </a>

          {/* FAQ */}
          <a 
            {...homeLink('#faq')}
          >
            FAQ
          </a>

          <a 
            className="nav-quote" 
            href="https://wa.me/8613760699327?text=Hello%20Paper%20Bag%20Works%2C%20I%20would%20like%20to%20inquire%20about%20custom%20paper%20bag%20production." 
            target="_blank" 
            rel="noreferrer"
            aria-label="Contact via WhatsApp"
          >
            <MessageCircle size={14} /> WhatsApp <ArrowUpRight size={13} />
          </a>
        </nav>

        <button 
          className="menu-toggle" 
          type="button" 
          onClick={() => setMenuOpen(!menuOpen)} 
          aria-label={menuOpen ? 'Close menu' : 'Open menu'} 
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Main Content Area */}
      {isFactory ? (
        <FactoryPage />
      ) : currentView === 'products-hub' ? (
        <ProductsHubPage 
          onBackToHome={() => navigateToHomeSection('#top')}
          onSelectScenario={handleOpenScenario}
          onOpenQuoteWithTag={handleOpenQuoteWithTag}
        />
      ) : currentView !== 'home' && activeScenario ? (
        <ScenarioPage 
          scenario={activeScenario}
          onBackToHome={() => handleOpenProductsHub()}
          onSelectScenario={handleOpenScenario}
          onOpenQuoteWithTag={handleOpenQuoteWithTag}
        />
      ) : (
        <main id="main">
          {/* Hero Section */}
          <HomeBanner />

          {/* Trust Strip */}
          <section className="trust-strip section-pad" id="intro">
            <div className="section-heading compact-heading"><span className="eyebrow">FROM PAPER TO PRODUCT</span><h2>Make a bag that<br /><i>represents you.</i></h2></div>
            <p className="trust-copy">We treat packaging as part of the brand experience. From paper weight and fold proportions to the feel of the handle, every detail is designed around the impression you want to leave.</p>
            <FactoryFilm />
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <ShoppingBag size={24} />
                </div>
                <div className="stat-content">
                  <strong>2,000+</strong>
                  <span>Brand projects</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <Layers size={24} />
                </div>
                <div className="stat-content">
                  <strong>18</strong>
                  <span>Paper stocks &amp; textures</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <Sparkles size={24} />
                </div>
                <div className="stat-content">
                  <strong>6</strong>
                  <span>Core finish families</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <ShieldCheck size={24} />
                </div>
                <div className="stat-content">
                  <strong>100%</strong>
                  <span>Pre-shipment inspection</span>
                </div>
              </div>
            </div>
          </section>

          {/* Industry applications */}
          <section className="applications-section section-pad" id="applications">
            <div className="section-heading">
              <span className="eyebrow">TAILORED INDUSTRY SOLUTIONS</span>
              <h2>Designed for your industry,<br /><i>crafted for daily life.</i></h2>
              <p>Explore paper bag options by industry. Click any scenario on the visual grid to inspect real factory dielines, recommended paper substrates, and technical specifications.</p>
            </div>

            <div className="industry-catalog" id="industry-catalog">
              {SCENARIO_PAGES.map((sc, index) => (
                <a
                  key={sc.id}
                  {...newTab}
                  href={`/products/${sc.slug ?? sc.id}.html`}
                  className="industry-entry"
                >
                  <span className="industry-photo">
                    <img src={sc.gridImage} alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="industry-caption">
                    <small aria-hidden="true">{String(index + 1).padStart(2, '0')}</small>
                    <span>{sc.gridTitle}</span>
                    <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* Featured Products Grid */}
          <section className="section-pad dark-section" id="products">
            <div className="section-heading">
              <span className="eyebrow">CUSTOM PACKAGING COLLECTION</span>
              <h2>Custom paper bags,<br /><i>tailored to your brand.</i></h2>
              <p>Discover our featured custom paper bags, from everyday kraft shopping bags to premium gift packaging with custom printing and luxury finishes.</p>
            </div>
            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={product.title}>
                  <a {...newTab} href={`/products/${product.slug}.html`} className="product-visual" style={{ display: 'block', textDecoration: 'none' }}>
                    <img 
                      src={product.image} 
                      alt={product.alt} 
                      className="product-img"
                      loading="lazy"
                      decoding="async"
                    />
                    <img
                      src={product.lifestyle}
                      alt=""
                      className="product-lifestyle"
                      loading="lazy"
                      decoding="async"
                      fetchpriority="low"
                      onError={event => { event.currentTarget.style.display = 'none'; }}
                    />
                    <span className="product-number">{product.number}</span>
                  </a>
                  <div className="product-card-body">
                    <span className="tag-pill">{product.tag}</span>
                    <h3>
                      <a {...newTab} href={`/products/${product.slug}.html`} style={{ color: 'inherit', textDecoration: 'none' }}>
                        {product.title}
                      </a>
                    </h3>
                    <p>{product.description}</p>
                    <div className="spec-row">
                      {product.specs.map((spec) => <span key={spec}>{spec}</span>)}
                    </div>
                    <ProductActions title={product.title} />
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Manufacturing Workflow Section */}
          <section className="workflow-section section-pad" id="process">
            <div className="section-heading">
              <span className="eyebrow">CUSTOM MANUFACTURING PROCESS</span>
              <h2>Seamless workflow,<br /><i>from concept to delivery.</i></h2>
              <p>Our structured manufacturing workflow ensures every detail — from requirements and 3D dieline engineering to sample approval, automated mass production and 100% QC inspection — meets your brand standards.</p>
            </div>
            <a
              className="workflow-banner-wrapper"
              href="https://www.paperbagworks.com/paper-bag-selection"
              aria-label="Explore paper bag selection and customization options"
            >
              <img 
                src={processWorkflow} 
                alt="Paper Bag Works Custom Manufacturing Process: Requirements, Custom Design, Sampling, Mass Production, QC Inspection, Global Delivery" 
                className="workflow-grid-img"
                loading="lazy"
                decoding="async"
              />
            </a>
          </section>

          {/* Materials & Finishes Section */}
          <section className="section-pad materials-section" id="materials">
            <div className="section-heading centered">
              <span className="eyebrow">MATERIALS &amp; FINISHES</span>
              <h2>One bag.<br /><i>A different feeling.</i></h2>
              <p>Finishes change the way light moves. Paper changes the way a brand feels in the hand. We help you find the right combination.</p>
            </div>
            <div className="material-grid">
              {materials.map((material) => (
                <article className="material-card" key={material.title}>
                  <a {...newTab} href="/paper-bag-selection" aria-label={`Explore ${material.title} in Paper Bag Selection`} style={{ display: 'block', outlineOffset: '-3px' }}>
                    <img className="material-card-image" src={material.image} alt={`${material.title} paper bag finish example`} loading="lazy" decoding="async" />
                  </a>
                  <div className="material-card-content">
                    <span className="material-icon">{material.icon}</span>
                    <h3>{material.title}</h3>
                    <span className="material-for">{material.forText}</span>
                    <p>{material.copy}</p>
                  </div>
                </article>
              ))}
            </div>
            <section className="paper-guide" aria-labelledby="paper-title">
              <figure className="paper-photo">
                <img src={paperComparison} loading="lazy" decoding="async" width="1536" height="1024" alt="A rigid white card bag with black ribbon handles beside brown and white kraft bags with twisted paper handles." />
                <figcaption>
                  <strong>White Cardstock<small>Smooth &amp; structured</small></strong>
                  <strong>Brown Kraft<small>Warm &amp; natural</small></strong>
                  <strong>White Kraft<small>Matte &amp; textured</small></strong>
                </figcaption>
              </figure>
              <div className="paper-copy">
                <span>Paper guide</span>
                <h3 id="paper-title">Which paper <br /><i>fits your bag?</i></h3>
                <p>White cardstock holds a crisp shape. Brown kraft shows off its natural fibers. White kraft keeps that texture on a clean, white surface.</p>
                <a href="https://www.paperbagworks.com/size-options" target="_blank" rel="noopener noreferrer" aria-label="View size options (opens in a new tab)">View size options
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </section>
            <SpotPrint />
            <div className="material-callout">
              <div>
                <span className="eyebrow">SAMPLE KIT</span>
                <h3>Feel the paper before you commit.</h3>
                <p>Share your brand direction and we will recommend a considered paper and finish combination.</p>
              </div>
              <a className="button outline" {...quoteLink}>Request material advice <ArrowUpRight size={17} /></a>
            </div>
          </section>

          {/* Atelier Craftsmanship & Dieline Engineering Section */}
          <section className="factory-section section-pad" id="craft">
            <div className="atelier-showcase-visual">
              <div className="atelier-img-container">
                <img 
                  src={craftShowcase} 
                  alt="Paper Bag Works Master Craftsman Atelier Workshop Bench with Dieline Blueprints, Pantone Swatches and Luxury Forest Green Bag" 
                  className="atelier-main-img"
                  loading="lazy"
                  decoding="async"
                />
                
                {/* Interactive Craftsmanship Hotspot Badges */}
                <div className="craft-hotspot pin-handle" title="100% Cotton Herringbone Handle">
                  <span className="hotspot-pulse" />
                  <div className="hotspot-tooltip">
                    <strong>01 · Pure Cotton Twill Ribbon</strong>
                    <p>Herringbone weave with reinforced top hem anchors</p>
                  </div>
                </div>

                <div className="craft-hotspot pin-foil" title="Custom Copper Die Hot Foil Stamping">
                  <span className="hotspot-pulse" />
                  <div className="hotspot-tooltip">
                    <strong>02 · Razor-Sharp Hot Foil</strong>
                    <p>High-precision copper die gold stamping with mirror sheen</p>
                  </div>
                </div>

                <div className="craft-hotspot pin-pantone" title="Pantone® Lab Color Matching">
                  <span className="hotspot-pulse" />
                  <div className="hotspot-tooltip">
                    <strong>03 · Pantone® Color Calibration</strong>
                    <p>Accurate color fidelity across kraft &amp; art board</p>
                  </div>
                </div>

                <div className="craft-hotspot pin-dieline" title="Structural CAD Dieline Blueprint">
                  <span className="hotspot-pulse" />
                  <div className="hotspot-tooltip">
                    <strong>04 · Precision CAD Dieline</strong>
                    <p>Anti-sagging reinforced bottom &amp; crisp gusset scoring</p>
                  </div>
                </div>

                {/* Floating Craft Stamp */}
                <div className="atelier-craft-stamp">
                  <div className="stamp-monogram">PBW</div>
                  <span>ORIGINAL<br />ATELIER CRAFT</span>
                </div>
              </div>
              
              <a 
                className="text-link atelier-link" 
                href="https://wa.me/8613760699327?text=Hi%20Wing%2C%20I%20would%20like%20to%20request%20a%20sample%20kit%20and%20dieline%20advice%20for%20Paper%20Bag%20Works%20custom%20packaging." 
                target="_blank" 
                rel="noreferrer"
              >
                Request sample kit &amp; dieline advice <MoveRight size={20} />
              </a>
            </div>

            <div className="factory-copy">
              <span className="eyebrow">THE PAPER BAG WORKS ADVANTAGE</span>
              <h2>Precision dielines,<br /><i>uncompromising craft.</i></h2>
              <p>From hand-drafted structural dielines and Pantone color calibration to artisan hot foil stamping, we turn flat paper sheets into memorable brand assets.</p>
              <div className="feature-list">
                <div>
                  <PackageCheck size={22} />
                  <span>
                    <strong>Structure-First Engineering</strong>
                    <small>Weight-bearing load capacity tests and reinforced turn-top hems before finalizing dielines.</small>
                  </span>
                </div>
                <div>
                  <Sparkles size={22} />
                  <span>
                    <strong>Master Foil &amp; Emboss Precision</strong>
                    <small>Custom-etched copper dies ensure microscopic typography clarity, sharp foil edges, and deep blind debossing.</small>
                  </span>
                </div>
                <div>
                  <CircleCheck size={22} />
                  <span>
                    <strong>100% In-House Optical Inspection</strong>
                    <small>Print registration, handle tensile strength, glue bond integrity, and corner folding strictly checked prior to shipment.</small>
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Comparison Section */}
          <section className="compare-section section-pad dark-section">
            <div className="section-heading centered"><span className="eyebrow">WHY PAPER BAG WORKS</span><h2>Make packaging<br /><i>a brand asset.</i></h2></div>
            <div className="compare-grid">
              <div className="compare-card muted">
                <span className="compare-label">Standard print ordering</span>
                <h3>Only solves “it fits”</h3>
                {['Template sizes and paper', 'Scattered communication', 'No view of production', 'Limited finish options'].map((item) => <p key={item}><X size={17} />{item}</p>)}
              </div>
              <div className="compare-card featured">
                <span className="compare-label">Paper Bag Works · Custom service</span>
                <h3>Helps you get remembered</h3>
                {['Structure built around your goal', 'One advisor from brief to delivery', 'Sample approval before production', 'Paper and finishes freely combined'].map((item) => <p key={item}><Check size={17} />{item}</p>)}
                <a className="button primary" {...quoteLink}>Talk through your project <ArrowUpRight size={17} /></a>
              </div>
            </div>
          </section>

          {/* Showcase Sections: Factory Equipment & Client Brands */}
          <ShowcaseSections />

          {/* FAQ Section */}

          <section className="sourcing-paths section-pad" aria-labelledby="sourcing-title">
            <div className="section-heading"><span className="eyebrow">WHOLESALE &amp; CUSTOM PRINTING</span><h2 id="sourcing-title">Find paper bags<br /><i>for your next order.</i></h2></div>
            <p>Looking for a paper bag manufacturer? Start with the bag style and intended use. We help you specify custom paper bags with logo printing, handles and finishes for bulk orders.</p>
            <div className="sourcing-grid">
              <a {...newTab} href="/kraft-paper-bags.html"><img src="/assets/images/categories/kraft.webp" alt="Kraft shopping bags with cobalt blue printing" width="960" height="720" loading="lazy" /><h3>Kraft paper bags</h3><p>Compare brown and white paper bags, handle styles and custom printing for everyday retail.</p><span>Explore kraft bags →</span></a>
              <a {...newTab} href="/paper-gift-bags.html"><img src="/assets/images/categories/gift.webp" alt="Forest green gift bag with champagne ribbon handles" width="960" height="720" loading="lazy" /><h3>Paper gift bags</h3><p>Plan branded gifts, event packaging and boutique presentation with a suitable paper and finish.</p><span>Explore gift bags →</span></a>
              <a {...newTab} href="/products/sourdough-bread-bags.html"><img src="/assets/images/categories/bread-carrier.webp" alt="Individually wrapped loaf in a kraft carry bag with twisted paper handles" width="960" height="720" loading="lazy" /><h3>Paper bags for bread</h3><p>Carry individually wrapped loaves in kraft paper bags with twisted paper handles.</p><span>Explore bakery bags →</span></a>
            </div>
            <p><a {...newTab} href="/industries">Find paper bags for your industry →</a></p><p className="sourcing-note">For paper bags wholesale, share your quantity, finished dimensions, artwork, delivery country and required date. A clear brief helps us quote the right construction and shipping scope.</p>
          </section>
          <section className="faq-section section-pad" id="faq">
            <div className="faq-intro"><span className="eyebrow">FREQUENTLY ASKED QUESTIONS</span><h2>A few questions<br /><i>about paper bags.</i></h2><p>If you do not see your question here, send us your brief and we will answer directly.</p><a className="text-link" {...quoteLink}>Ask us directly <MoveRight size={18} /></a></div>
            <div className="faq-list">
              {faqs.map(([question, answer], index) => (
                <div className={openFaq === index ? 'faq-item is-open' : 'faq-item'} key={question}>
                  <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                    <span>{question}</span><ChevronDown size={19} />
                  </button>
                  {openFaq === index && <p>{answer}</p>}
                </div>
              ))}
            </div>
          </section>

          {/* Quote Request Form Section */}
          <section className="quote-section section-pad" id="quote">
            <div className="quote-card">
              <div className="quote-intro">
                <span className="eyebrow">START A PROJECT</span>
                <h2>Request a custom quote<br /><i>and free sample kit.</i></h2>
                <p>Share your project basics and our packaging engineers will reply within 24 hours with dieline guidance, material recommendations, and wholesale pricing.</p>
                <div className="consultant">
                  <span className="consultant-avatar">P</span>
                  <span><strong>Paper Bag Works consulting team</strong><small><b /> Online · usually replies in 2 hours</small></span>
                </div>
                <ul className="trust-list">
                  <li><Check size={16} /> Free design guidance &amp; structural mockups</li>
                  <li><Check size={16} /> Physical sample approval before mass production</li>
                  <li><Check size={16} /> Direct manufacturer pricing with zero middlemen</li>
                </ul>
              </div>
              <QuoteForm prefilledNote={prefilledNote} setPrefilledNote={setPrefilledNote} />
            </div>
          </section>
        </main>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" {...homeLink('#top')}>
              <img className="brand-icon" src={brandIcon} alt="Paper Bag Works" />
              <span><strong>PAPER</strong><em>BAG WORKS</em><small>Custom Paper Packaging</small></span>
            </a>
            <p>From concept dielines to direct factory delivery, we manufacture bespoke luxury paper bags for worldwide retail, beauty, culinary and event brands.</p>
            <div className="footer-meta">
              <span>Direct Export Facility: Guangdong, China</span>
              <span>Global Inquiries: 1@paperbagworks.com</span>
            </div>
          </div>
          <div>
            <h4>Product Collections</h4>
            <div className="footer-links">
              <a {...homeTab} href="/products.html">All Paper Bags</a>
              <a {...homeLink('#products')}>Featured Paper Bags</a>
              <a {...homeTab} href="/size-options.html">38 Ready Die Sizes Catalog</a>
              <a {...homeLink('#materials')}>Paper &amp; Finish Options</a>
            </div>
          </div>
          <div>
            <h4>Factory &amp; Compliance</h4>
            <div className="footer-links">
              <a {...homeTab} href="/factory.html">Factory Tour</a>
              <a {...homeLink('#process')}>Manufacturing Workflow</a>
              <a {...homeLink(isFactory ? '#facility' : '#factory-showcase')}>Heidelberg Press Facility</a>
              <a {...homeLink('#faq')}>FAQ &amp; MOQs</a>
              <a {...quoteLink}>Request Sample Kit</a>
            </div>
          </div>
          <div>
            <h4>Direct Manufacturer Contact</h4>
            <div className="footer-links">
              <a href="https://wa.me/8613760699327?text=Hello%20Paper%20Bag%20Works%2C%20I%20am%20interested%20in%20custom%20paper%20packaging." target="_blank" rel="noreferrer">
                WhatsApp: +86 13760699327
              </a>
              <a {...homeTab} href="mailto:1@paperbagworks.com">Email: 1@paperbagworks.com</a>
              <span>FSC® Certified · 100% Recyclable</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Paper Bag Works. All rights reserved. Custom Paper Bags Manufacturer.</p>
          <div className="footer-badges">
            <span>FSC® Certified</span>
            <span>Food Contact Safe</span>
            <span>Zero Plastic Inks</span>
          </div>
        </div>
      </footer>

      {/* Floating Paper Bag Widget */}
      {isFactory ? <ContactPanel /> : <div
        className={`floating-bag-widget ${bagMenuOpen ? 'is-active' : ''}`}
        onMouseEnter={() => setBagMenuOpen(true)}
        onMouseLeave={() => setBagMenuOpen(false)}
      >
        <button 
          type="button" 
          className="bag-trigger-btn"
          onClick={() => setBagMenuOpen(!bagMenuOpen)}
          aria-label="Toggle contact menu"
          title="Contact via WhatsApp & Phone"
        >
          <div className="bag-shape-container">
            <div className="bag-rope-handle" />
            <div className="bag-shape-body">
              <div className="bag-monogram">PBW</div>
              <div className="bag-icons-row">
                <span className="wa-icon-badge" title="WhatsApp">
                  <MessageCircle size={22} />
                </span>
                <span className="phone-icon-badge" title="Phone">
                  <Phone size={20} />
                </span>
              </div>
              <span className="bag-label-text">HELP</span>
            </div>
            <span className="bag-status-dot" />
          </div>
        </button>

        <div className="bag-popover">
          <div className="bag-popover-header">
            <span className="popover-badge">DIRECT FACTORY CONTACT</span>
            <h4>Paper Bag Works</h4>
            <p>Fast wholesale quote &amp; dieline advice</p>
          </div>

          <div className="bag-popover-actions">
            <a 
              href="https://wa.me/8613760699327?text=Hello%20Paper%20Bag%20Works%2C%20I%20would%20like%20to%20inquire%20about%20custom%20paper%20bag%20production." 
              target="_blank" 
              rel="noreferrer"
              className="popover-action"
            >
              <div className="action-icon wa-bg"><MessageCircle size={18} /></div>
              <div className="action-info">
                <strong>WhatsApp Chat</strong>
                <span>+86 13760699327 · Instant reply</span>
              </div>
            </a>

            <a {...newTab} href="tel:+8613760699327" className="popover-action">
              <div className="action-icon phone-bg"><Phone size={17} /></div>
              <div className="action-info">
                <strong>Direct Call</strong>
                <span>+86 13760699327</span>
              </div>
            </a>

            <a 
              {...quoteLink}
              className="popover-action quote-action"
              onClick={() => setBagMenuOpen(false)}
            >
              <strong>Request Free Sample Kit &amp; Quote</strong>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>}
    </div>
  );
}

const rootElement = typeof document !== 'undefined' ? document.getElementById('root') : null;
if (rootElement) {
  const app = <App isFactory={document.body.dataset.page === 'factory'} />;
  if (rootElement.hasChildNodes()) hydrateRoot(rootElement, app);
  else createRoot(rootElement).render(app);
}
