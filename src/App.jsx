import React, { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import ImageFrame from "./ImageFrame.jsx";
import { galleryCategories, galleryDescriptions, galleryItems } from "./galleryData.js";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Aperture, BadgeCheck,
  Check, ChevronDown, ChevronRight, CirclePlay, Cloud, CreditCard,
  Heart, Image as ImageIcon, Languages, Layers3, Menu, MessageCircle, MonitorPlay,
  Play, ScanFace, ShieldCheck, Sparkles, Upload, Video,
  QrCode, X, Zap,
} from "lucide-react";
import ProductPage from "./ProductPages.jsx";
import SolutionPage from "./SolutionPages.jsx";

const photos = {
  hero: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1500&q=85",
  wedding: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
  portrait: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
  birthday: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80",
  outdoors: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=80",
  corporate: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
  traditional: "https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?auto=format&fit=crop&w=900&q=80",
  school: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
  concert: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80",
  sports: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80",
  fashion: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
  family: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80",
  event: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80",
};

const products = [
  { icon: ScanFace, name: "AI Photo Sharing", text: "Let guests find their moments in seconds with smart, face-based gallery discovery.", tag: "SMART DISCOVERY" },
  { icon: QrCode, name: "QR Code Sharing", text: "Give guests a quick scan-to-gallery link they can open right from the event.", tag: "SCAN & SHARE" },
  { icon: Heart, name: "Photo Selection", text: "Collect favourites and approvals in one beautifully simple client workflow.", tag: "CLIENT FAVORITES" },
  { icon: CreditCard, name: "Photo Selling", text: "Offer digital downloads with clear pricing and a smooth buying experience.", tag: "SELL WITH EASE" },
  { icon: Aperture, name: "Photography Website", text: "Showcase your work with a polished portfolio that feels unmistakably yours.", tag: "YOUR BRAND, ONLINE" },
  { icon: Layers3, name: "Digital Albums", text: "Turn a collection of images into a refined album clients love to revisit.", tag: "MADE TO KEEP" },
  { icon: BadgeCheck, name: "Event Management", text: "Keep event details, uploads, and client galleries organized in one place.", tag: "EVERYTHING IN SYNC" },
  { icon: MonitorPlay, name: "Live Photo Display", text: "Bring the room together with a live photo experience for the big screen.", tag: "IN THE MOMENT" },
  { icon: Video, name: "Event Video Sharing", text: "Deliver highlight films and event videos alongside the photographs.", tag: "MORE TO RELIVE" },
  { icon: CirclePlay, name: "Live Streaming", text: "Give loved ones a front-row seat, wherever they are watching from.", tag: "SHARE THE MOMENT" },
  { icon: CreditCard, name: "Billing Management", text: "Keep quotes, invoices, and payment details clear and easy to follow.", tag: "BUSINESS, SIMPLIFIED" },
  { icon: Sparkles, name: "Digital Invitations", text: "Create and share an invitation that sets the tone before the day begins.", tag: "A LOVELY FIRST IMPRESSION" },
];

const solutions = [
  ["Wedding Photography", "Make every milestone easy to share and cherish.", photos.wedding],
  ["School Photography", "Organize class portraits and school-day memories.", photos.school],
  ["Event Photography", "Give every gathering a gallery of its own.", photos.event],
  ["Portrait Photography", "Create a personal, considered finish for every sitting.", photos.portrait],
  ["Sports Photography", "Help teams and families find the action that was theirs.", photos.sports],
  ["Corporate Photography", "Deliver polished event galleries to your whole team.", photos.corporate],
];

const featureList = [
  [Zap, "Effortlessly simple", "A thoughtful workspace that keeps everyday tasks feeling light."],
  [ShieldCheck, "Secure by design", "Private, event-based galleries help you share with confidence."],
  [ScanFace, "Faster photo discovery", "Smart photo-finding tools help guests get to their moments."],
  [QrCode, "QR code sharing", "Let guests reach an event gallery with a quick scan."],
  [Languages, "Client language options", "Let clients browse gallery controls in a language they understand."],
  [Heart, "Client photo selection", "Make proofing, favourites, and approvals an easy conversation."],
  [Aperture, "Your brand, everywhere", "Add your studio identity to the moments clients experience."],
  [Layers3, "Event-based galleries", "Keep every upload and client collection beautifully organized."],
  [Cloud, "Ready on any device", "A responsive experience for photographers and guests on the go."],
  [MessageCircle, "Client-ready workflows", "Give each project a clear, professional path from start to finish."],
  [CreditCard, "Clearer billing", "Keep payment details and invoices together with your client work."],
  [ArrowDown, "Easy photo delivery", "Let clients browse and download their images without the back-and-forth."],
];

const studioStories = [
  { eyebrow: "CLIENT GALLERIES", title: "A thoughtful place for every story.", text: "Give each event its own private gallery, then let guests explore the photographs at their own pace.", icon: ImageIcon },
  { eyebrow: "PHOTO SELECTION", title: "Make choosing part of the experience.", text: "Bring favourites, feedback, and approvals into one clear conversation between the client and studio.", icon: Heart },
  { eyebrow: "DIGITAL DELIVERY", title: "Finish with a handoff that feels considered.", text: "Share photographs and films in a polished gallery clients can revisit when the moment comes back to mind.", icon: Cloud },
];

const plans = [
  { name: "Starter", description: "For independent photographers shaping a simpler workflow.", price: "Pricing on request", topics: ["Client galleries and QR sharing", "Photo selection and approvals", "Digital delivery"], highlight: false },
  { name: "Professional", description: "For growing studios bringing more work into one place.", price: "Pricing on request", topics: ["Studio workflow and booking overview", "Event and team coordination", "Client delivery and studio branding"], highlight: true },
  { name: "Enterprise", description: "For teams looking for a conversation-led setup.", price: "Custom pricing", topics: ["Team and access requirements", "Existing workflows and systems", "Implementation considerations"], highlight: false },
];

const faqs = [
  ["What is PHOTOSTUDIO?", "PHOTOSTUDIO is a photography business platform designed to bring event organization, client galleries, photo selection, and delivery together."],
  ["How can photographers upload photos?", "Create an event in your studio workspace, then add photographs to its private gallery. Upload options and limits will depend on the plan you choose."],
  ["Can customers select photographs online?", "Yes. Client selection tools let your customers browse a gallery and mark the images they would like you to review."],
  ["Can I create event-specific galleries?", "Yes. Organize images into individual event galleries so every client has a clear place to view their photographs."],
  ["Can I share photographs through QR codes?", "Shareable gallery links and QR-code access can make it easier for guests to reach an event gallery."],
  ["Is customer photo access secure?", "Galleries are designed for private, event-based sharing. Your studio can control how and with whom each gallery is shared."],
  ["Can I customize my studio branding?", "Branded portfolio and gallery options help you make the client experience feel like your own."],
  ["What pricing plans are available?", "Starter, Professional, and Enterprise options are outlined above. Contact our team for a quote and details about plan limits and availability."],
];

function Logo({ light = false }) {
  return <Link className={`brand ${light ? "brand-light" : ""}`} to="/" aria-label="PHOTOSTUDIO home">
    <span className="brand-mark"><Aperture size={23} strokeWidth={1.7} /></span>
    <span className="brand-type">PHOTO<span>STUDIO</span><small>YOUR MOMENTS, BEAUTIFULLY MANAGED</small></span>
  </Link>;
}

function Button({ children, href = "#contact", secondary = false, ...props }) {
  const { pathname } = useLocation();
  const to = href.startsWith("#") && pathname !== "/" ? `/${href}` : href;
  return <Link className={`button ${secondary ? "button-secondary" : ""}`} to={to} {...props}>{children}<ArrowUpRight size={16} /></Link>;
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState("");
  const { pathname } = useLocation();
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);
  const closeMenu = (event) => {
    setMenuOpen(false);
    setOpenDropdown("");
    if (event?.currentTarget?.closest(".dropdown-panel")) event.currentTarget.blur();
  };
  const toggleDropdown = (name) => setOpenDropdown((current) => current === name ? "" : name);
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        if (window.matchMedia("(max-width: 820px)").matches) menuButtonRef.current?.focus();
        else document.activeElement?.blur();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!navRef.current?.contains(event.target)) closeMenu();
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);
  return <header className="navbar">
    <div className="container nav-inner">
      <Logo />
      <button className="mobile-menu" ref={menuButtonRef} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav ref={navRef} className={`nav-links ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
        <Link to="/" onClick={closeMenu} aria-current={pathname === "/" ? "page" : undefined}>Home</Link>
        <div className={`nav-dropdown ${pathname.startsWith("/products/") ? "nav-current" : ""}`}>
          <button className="nav-dropdown-trigger" aria-current={pathname.startsWith("/products/") ? "page" : undefined} aria-expanded={openDropdown === "products"} aria-controls="products-menu" onClick={() => toggleDropdown("products")}>Products <ChevronDown size={13} /></button>
          <div className={`dropdown-panel ${openDropdown === "products" ? "dropdown-open" : ""}`} id="products-menu"><span className="dropdown-label">A BETTER WAY TO WORK</span><Link to="/products/client-galleries" aria-current={pathname === "/products/client-galleries" ? "page" : undefined} onClick={closeMenu}>Client Galleries <ChevronRight size={15} /></Link><Link to="/products/photo-selection" aria-current={pathname === "/products/photo-selection" ? "page" : undefined} onClick={closeMenu}>Photo Selection <ChevronRight size={15} /></Link><Link to="/products/studio-management" aria-current={pathname === "/products/studio-management" ? "page" : undefined} onClick={closeMenu}>Studio Management <ChevronRight size={15} /></Link><Link to="/products/digital-delivery" aria-current={pathname === "/products/digital-delivery" ? "page" : undefined} onClick={closeMenu}>Digital Delivery <ChevronRight size={15} /></Link></div>
        </div>
        <div className={`nav-dropdown ${pathname.startsWith("/solutions/") ? "nav-current" : ""}`}>
          <button className="nav-dropdown-trigger" aria-current={pathname.startsWith("/solutions/") ? "page" : undefined} aria-expanded={openDropdown === "solutions"} aria-controls="solutions-menu" onClick={() => toggleDropdown("solutions")}>Solutions <ChevronDown size={13} /></button>
          <div className={`dropdown-panel ${openDropdown === "solutions" ? "dropdown-open" : ""}`} id="solutions-menu"><span className="dropdown-label">MADE FOR YOUR CRAFT</span><Link to="/solutions/wedding-photography" aria-current={pathname === "/solutions/wedding-photography" ? "page" : undefined} onClick={closeMenu}>Wedding Photography <ChevronRight size={15} /></Link><Link to="/solutions/school-photography" aria-current={pathname === "/solutions/school-photography" ? "page" : undefined} onClick={closeMenu}>School Photography <ChevronRight size={15} /></Link><Link to="/solutions/event-photography" aria-current={pathname === "/solutions/event-photography" ? "page" : undefined} onClick={closeMenu}>Event Photography <ChevronRight size={15} /></Link><Link to="/solutions/portrait-photography" aria-current={pathname === "/solutions/portrait-photography" ? "page" : undefined} onClick={closeMenu}>Portrait Photography <ChevronRight size={15} /></Link><Link to="/solutions/sports-photography" aria-current={pathname === "/solutions/sports-photography" ? "page" : undefined} onClick={closeMenu}>Sports Photography <ChevronRight size={15} /></Link><Link to="/solutions/corporate-photography" aria-current={pathname === "/solutions/corporate-photography" ? "page" : undefined} onClick={closeMenu}>Corporate Photography <ChevronRight size={15} /></Link></div>
        </div>
        <Link to="/#features" onClick={closeMenu}>Features</Link><Link to="/#pricing" onClick={closeMenu}>Pricing</Link><Link to="/#about" onClick={closeMenu}>About us</Link><Link to="/#contact" onClick={closeMenu}>Contact</Link>
        <div className="nav-actions"><Link className="login-link" to="/products/client-galleries" onClick={closeMenu}>Gallery preview</Link><Button href="/#contact" onClick={closeMenu}>Ask about a trial</Button></div>
      </nav>
    </div>
  </header>;
}

function Hero() {
  const [language, setLanguage] = useState("en");
  const clientCopy = {
    en: { gallery: "Your event gallery", favorites: "Favorites", download: "Download photos" },
    es: { gallery: "Tu galería del evento", favorites: "Favoritos", download: "Descargar fotos" },
    hi: { gallery: "आपकी इवेंट गैलरी", favorites: "पसंदीदा", download: "फ़ोटो डाउनलोड करें" },
    ta: { gallery: "உங்கள் நிகழ்வு கேலரி", favorites: "விருப்பமானவை", download: "புகைப்படங்களைப் பதிவிறக்கு" },
    fr: { gallery: "Votre galerie d’événement", favorites: "Favoris", download: "Télécharger les photos" },
  };
  const preview = clientCopy[language];
  return <section className="hero section-anchor" id="home">
    <div className="hero-wash" />
    <div className="container hero-layout">
      <div className="hero-copy reveal">
        <div className="eyebrow"><span className="eyebrow-line" /> A CALMER WAY TO RUN YOUR STUDIO</div>
        <h1>Your photography business,<br /><em>smarter and faster.</em></h1>
        <p>Manage your studio, share event photos with a quick QR scan, and let every client enjoy their gallery in a language they understand.</p>
        <div className="hero-actions"><Button href="#contact">Ask about a free trial</Button><a className="text-button" href="#features"><span className="play-icon"><Play size={12} fill="currentColor" /></span> Explore features</a></div>
        <div className="hero-highlights"><span><QrCode size={15} /> QR code sharing</span><i /><span><Languages size={15} /> Client language options</span></div>
        <div className="hero-note"><span className="hero-note-icon"><Aperture size={17} /></span><span>A smoother experience for your studio<br />and every client you serve.</span></div>
      </div>
      <div className="hero-visual reveal">
        <div className="hero-image-wrap"><ImageFrame className="hero-photo" imageClassName="hero-image" src={photos.hero} alt="A couple celebrating their wedding surrounded by friends" loading="eager" /><div className="image-caption"><span>THE BEGINNING OF FOREVER</span><strong>Moments worth keeping.</strong></div></div>
        <div className="floating-card gallery-float qr-float"><div className="float-icon"><QrCode size={18} /></div><div><strong>QR code sharing</strong><span>Scan to open the event gallery</span></div><span className="status-dot" /></div>
        <div className="floating-card insight-float language-float"><div className="language-card-heading"><Languages size={15} /><strong>Client gallery preview</strong><label className="language-select-label" htmlFor="client-language">Choose a language</label><select id="client-language" aria-label="Preview client gallery language" value={language} onChange={(event) => setLanguage(event.target.value)}><option value="en">English</option><option value="hi">हिन्दी</option><option value="ta">தமிழ்</option><option value="es">Español</option><option value="fr">Français</option></select></div><div className="client-preview"><span>{preview.gallery}</span><div><span>{preview.favorites}</span><span>{preview.download}</span></div></div></div>
      </div>
    </div>
    <a className="scroll-cue" href="#numbers"><span>DISCOVER THE DIFFERENCE</span><ArrowDown size={14} /></a>
  </section>;
}

function Numbers() {
  const principles = [
    { number: "01", icon: Layers3, title: "Keep work in context", text: "Bring event details and client photographs into one considered workflow." },
    { number: "02", icon: Heart, title: "Make choosing easier", text: "Give clients a clear way to browse, shortlist, and share their preferences." },
    { number: "03", icon: Cloud, title: "Hand over with care", text: "Present finished photographs in a gallery made for revisiting and sharing." },
  ];
  return <section className="numbers section-anchor" id="numbers"><div className="container numbers-inner">
    <div className="numbers-heading"><span className="eyebrow"><span className="eyebrow-line" /> BUILT AROUND THE PHOTOGRAPHS</span><h2>More room for<br /><em>the good stuff.</em></h2><p>Thoughtful tools for the work behind every frame, designed to leave more room for the creative part.</p></div>
    <div className="studio-principles">{principles.map(({ number, icon: Icon, title, text }) => <article className="studio-principle reveal" key={number}><span className="principle-number">{number}</span><Icon size={19} /><h3>{title}</h3><p>{text}</p></article>)}</div>
  </div></section>;
}

function SectionHeading({ eyebrow, title, emphasis, description, centered = false }) {
  return <div className={`section-heading reveal ${centered ? "heading-centered" : ""}`}><span className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</span><h2>{title} <em>{emphasis}</em></h2>{description && <p>{description}</p>}</div>;
}

function Products() {
  const productRoutes = [
    "/products/client-galleries",
    "/products/photo-selection",
    "/products/photo-selection",
    "/products/digital-delivery",
    "/products/client-galleries",
    "/products/digital-delivery",
    "/products/studio-management",
    "/products/digital-delivery",
    "/products/digital-delivery",
    "/products/digital-delivery",
    "/products/studio-management",
    "/products/studio-management",
  ];
  return <section className="section products-section section-anchor" id="products"><div className="container">
    <SectionHeading eyebrow="THE STUDIO TOOLKIT" title="Everything you need." emphasis="Nothing you don't." description="One thoughtful home for the little details, the big days, and all the beautiful work in between." />
    <div className="products-grid">{products.map(({ icon: Icon, name, text, tag }, i) => <article className={`product-card reveal ${i === 0 ? "product-featured" : ""}`} key={name}>
      <div className="product-card-top"><span className="product-icon"><Icon size={20} strokeWidth={1.6} /></span><span className="product-tag">{tag}</span></div>
      <h3>{name}</h3><p>{text}</p><Link className="learn-link" to={productRoutes[i]}>Discover more <ArrowUpRight size={15} /></Link>
      <span className="product-number">0{i + 1}</span>
    </article>)}</div>
    <div className="product-foot reveal"><span>One connected workflow. All the ways you work.</span><Link to="/#how-it-works">See how it works <ArrowRight size={15} /></Link></div>
  </div></section>;
}

function Solutions() {
  const solutionRoutes = [
    "/solutions/wedding-photography",
    "/solutions/school-photography",
    "/solutions/event-photography",
    "/solutions/portrait-photography",
    "/solutions/sports-photography",
    "/solutions/corporate-photography",
  ];
  return <section className="solutions-section section-anchor" id="solutions"><div className="container">
    <div className="solutions-header"><SectionHeading eyebrow="MADE FOR YOUR KIND OF MAGIC" title="One platform for" emphasis="every photography need." description="From a once-in-a-lifetime celebration to the moments that happen every day, make every gallery feel effortless." /><Link className="text-link" to="/solutions/wedding-photography">Find your fit <ArrowUpRight size={16} /></Link></div>
    <div className="solutions-grid">{solutions.map(([name, text, image], i) => <Link className={`solution-card reveal ${i === 0 || i === 5 ? "solution-wide" : ""}`} to={solutionRoutes[i]} key={name}>
      <ImageFrame src={image} alt="" className="solution-photo" loading="lazy" /><div className="solution-shade" /><span className="solution-count">0{i + 1}</span><div className="solution-copy"><h3>{name}</h3><p>{text}</p></div><span className="solution-arrow"><ArrowUpRight size={17} /></span>
    </Link>)}</div>
  </div></section>;
}

function HowItWorks() {
  const steps = [
    { number: "01", icon: Upload, title: "Upload photos", text: "Add the photographs from your studio account and keep every event together.", illustration: <><span className="step-cloud"><Cloud size={29} /></span><span className="upload-bar"><i /></span><span className="upload-file"><span /><i /><i /></span></> },
    { number: "02", icon: Layers3, title: "Organize & share", text: "Create a beautiful event gallery and share it with a link or QR code.", illustration: <><span className="mini-gallery"><i /><i /><i /></span><span className="qr-box">▦</span><span className="share-link">photostudio.com / event</span></> },
    { number: "03", icon: Heart, title: "Customers connect", text: "Guests can browse, choose their favorites, and download their photos.", illustration: <><ImageFrame className="customer-photo" src={photos.family} alt="Family sharing a moment outdoors" /><span className="photo-heart"><Heart size={17} fill="currentColor" /></span><span className="download-pill"><Check size={12} /> Saved to favorites</span></> },
  ];
  return <section className="how-section section-anchor" id="how-it-works"><div className="container"><SectionHeading eyebrow="THREE SIMPLE STEPS" title="From camera to" emphasis="cherished." description="A more considered way to bring your photographs and the people who love them together." centered />
    <div className="steps-grid">{steps.map(({ number, icon: Icon, title, text, illustration }) => <article className="step-card reveal" key={number}><div className="step-illustration">{illustration}<span className="step-number">{number}</span></div><span className="step-icon"><Icon size={18} /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
  </div></section>;
}

function Features() {
  return <section className="features-section section-anchor" id="features"><div className="container features-layout">
    <div className="features-intro"><SectionHeading eyebrow="THE THOUGHTFUL DETAILS" title="Less managing." emphasis="More making." description="We believe the best tools make themselves quietly useful—giving you back time for the work you love." /><Button href="#pricing">Explore plans</Button><div className="feature-note"><span className="feature-note-icon"><Sparkles size={19} /></span><span>Good software should feel like<br /><strong>an extra pair of hands.</strong></span></div></div>
    <div className="feature-grid">{featureList.map(([Icon, title, text], i) => <article className="feature-item reveal" key={title}><span className="feature-icon"><Icon size={19} strokeWidth={1.7} /></span><span className="feature-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
  </div></section>;
}

function Gallery() {
  const [filter, setFilter] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const visible = filter === "All" ? galleryItems : galleryItems.filter((item) => item.category === filter);
  const hasPreview = selectedIndex !== null;
  const selected = hasPreview ? visible[selectedIndex] : null;
  useEffect(() => {
    if (!hasPreview) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [hasPreview]);
  useEffect(() => {
    if (!hasPreview) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") setSelectedIndex((current) => (current + 1) % visible.length);
      if (event.key === "ArrowLeft") setSelectedIndex((current) => (current - 1 + visible.length) % visible.length);
      if (event.key === "Tab") {
        const buttons = [...(dialogRef.current?.querySelectorAll("button:not([disabled])") || [])];
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hasPreview, visible.length]);
  return <section className="gallery-section section-anchor" id="gallery"><div className="container">
    <SectionHeading eyebrow="OUR PHOTOGRAPHY" title="Every Image" emphasis="Has a Story" description="Explore a collection of moments, emotions and beautiful memories captured through our lens." />
    <div className="gallery-controls">
      <div className="filter-list" role="group" aria-label="Filter gallery">{galleryCategories.map((category) => <button className={filter === category ? "filter-active" : ""} aria-pressed={filter === category} onClick={() => setFilter(category)} key={category}>{category}</button>)}</div>
      <div className="gallery-summary" aria-live="polite">
        <p className="gallery-summary-count"><strong>{filter}</strong><span>{visible.length} {visible.length === 1 ? "photograph" : "photographs"}</span></p>
        <p className="gallery-summary-description">{galleryDescriptions[filter]}</p>
        {filter !== "All" && <span className="gallery-summary-total">{galleryItems.length} photographs in the full collection</span>}
      </div>
    </div>
    <div className="gallery-grid">{visible.map((item, index) => {
      const fallbackSrc = galleryItems.find((photo) => photo.category === item.category && photo.src !== item.src)?.src;
      return <button className="gallery-item" style={{ aspectRatio: item.ratio }} key={`${filter}-${item.src}`} onClick={(event) => { triggerRef.current = event.currentTarget; setSelectedIndex(index); }} aria-label={`Preview ${item.title}, ${item.category}`}>
        <ImageFrame src={item.src} fallbackSrc={fallbackSrc} alt={item.alt} className="gallery-media" loading="lazy" /><span className="gallery-hover"><span>{item.category}</span><strong>{item.title}</strong><span className="gallery-open"><ArrowUpRight size={18} /></span></span>
      </button>;
    })}</div>
    <div className="gallery-bottom"><span>Every image has a story. Give yours a beautiful place to live.</span><a className="text-link" href="#contact">Create your gallery <ArrowUpRight size={16} /></a></div>
  </div>
  {selected && <div className="lightbox" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="gallery-preview-title" aria-describedby="gallery-preview-category" onClick={() => setSelectedIndex(null)}><button className="lightbox-close" ref={closeRef} onClick={() => setSelectedIndex(null)} aria-label="Close preview"><X /></button><button className="lightbox-prev" onClick={(event) => { event.stopPropagation(); setSelectedIndex((selectedIndex - 1 + visible.length) % visible.length); }} aria-label="Previous photograph"><ArrowLeft /></button><div className="lightbox-image-shell" onClick={(event) => event.stopPropagation()}><ImageFrame src={selected.src} fallbackSrc={galleryItems.find((photo) => photo.category === selected.category && photo.src !== selected.src)?.src} alt={selected.alt} className="lightbox-media" loading="eager" /></div><button className="lightbox-next" onClick={(event) => { event.stopPropagation(); setSelectedIndex((selectedIndex + 1) % visible.length); }} aria-label="Next photograph"><ArrowRight /></button><div className="lightbox-caption"><span id="gallery-preview-category">{selected.category} · {selectedIndex + 1} of {visible.length}</span><strong id="gallery-preview-title">{selected.title}</strong></div></div>}
  </section>;
}

function StudioStories() {
  const [active, setActive] = useState(0);
  const move = (offset) => setActive((current) => (current + offset + studioStories.length) % studioStories.length);
  const item = studioStories[active];
  return <section className="studio-stories-section section-anchor" id="about"><div className="container studio-stories-layout">
    <div className="studio-stories-intro"><span className="eyebrow"><span className="eyebrow-line" /> A MORE CONSIDERED WORKFLOW</span><h2>Good work deserves<br />a <em>beautiful handoff.</em></h2><p>Explore the parts of the studio experience PHOTOSTUDIO is designed to bring together.</p><div className="studio-story-controls"><button aria-label="Previous studio detail" onClick={() => move(-1)}><ArrowLeft size={17} /></button><span>0{active + 1} <i>/</i> 0{studioStories.length}</span><button aria-label="Next studio detail" onClick={() => move(1)}><ArrowRight size={17} /></button></div><div className="story-pagination" role="group" aria-label="Choose studio detail">{studioStories.map((story, index) => <button key={story.eyebrow} aria-label={`Show ${story.eyebrow.toLowerCase()}`} aria-pressed={active === index} className={active === index ? "story-active" : ""} onClick={() => setActive(index)} />)}</div></div>
    <article className="studio-story-card" aria-live="polite"><span className="story-icon"><item.icon size={22} /></span><span className="story-eyebrow">{item.eyebrow}</span><h3>{item.title}</h3><p>{item.text}</p><Link className="learn-link" to={`/products/${item.eyebrow === "CLIENT GALLERIES" ? "client-galleries" : item.eyebrow === "PHOTO SELECTION" ? "photo-selection" : "digital-delivery"}`}>Explore this product <ArrowUpRight size={15} /></Link></article>
  </div></section>;
}

function Pricing({ selectedPlan, onSelectPlan }) {
  return <section className="pricing-section section-anchor" id="pricing"><div className="container">
    <SectionHeading eyebrow="FIND YOUR FIT" title="A plan for" emphasis="your kind of studio." description="Compare what each plan includes, then ask our team for current rates, plan limits, and availability." centered />
    <div className="pricing-grid">{plans.map((plan) => <article className={`price-card reveal ${plan.highlight ? "price-featured" : ""} ${selectedPlan === plan.name ? "price-selected" : ""}`} key={plan.name}>{plan.highlight && <span className="popular-label"><Sparkles size={13} /> A GOOD PLACE TO START</span>}<span className="plan-name">{plan.name}</span><h3>{plan.price}</h3><p className="plan-description">{plan.description}</p><button className={`button ${plan.highlight ? "" : "button-secondary"}`} type="button" aria-pressed={selectedPlan === plan.name} onClick={() => onSelectPlan(plan.name)}>{selectedPlan === plan.name ? "Selected for inquiry" : `Ask about ${plan.name}`} {selectedPlan === plan.name ? <Check size={16} /> : <ArrowUpRight size={16} />}</button><div className="plan-divider" /><span className="plan-includes">Topics we can explore</span><ul>{plan.topics.map((topicItem) => <li key={topicItem}><Check size={15} />{topicItem}</li>)}</ul><p className="plan-footnote">{plan.name === "Starter" ? "A practical first conversation about client-facing work." : plan.name === "Professional" ? "A closer look at your day-to-day studio needs." : "Discuss how a tailored setup might fit your team."}</p></article>)}</div>
    <p className="pricing-note">For a quote and current plan details, <a href="#contact">prepare an inquiry <ArrowUpRight size={13} /></a>.</p>
  </div></section>;
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return <section className="faq-section section-anchor" id="faq"><div className="container faq-layout">
    <div className="faq-intro"><SectionHeading eyebrow="A FEW GOOD QUESTIONS" title="Good to" emphasis="know." description="A few answers to help you picture what PHOTOSTUDIO can do for your studio." /><a className="text-link" href="#contact">Still curious? Talk to us <ArrowUpRight size={16} /></a><div className="faq-decoration"><MessageCircle size={27} /><span>We’re here to help</span></div></div>
    <div className="faq-list">{faqs.map(([question, answer], i) => <article className={`faq-item ${open === i ? "faq-open" : ""}`} key={question}><button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span><i>0{i + 1}</i>{question}</span><span className="faq-toggle">{open === i ? <X size={15} /> : <ArrowDown size={15} />}</span></button><div className="faq-answer"><p>{answer}</p></div></article>)}</div>
  </div></section>;
}

function Contact({ selectedPlan }) {
  const [status, setStatus] = useState("");
  const [topic, setTopic] = useState(selectedPlan || "");
  useEffect(() => setTopic(selectedPlan || ""), [selectedPlan]);
  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.namedItem("name");
    const message = form.elements.namedItem("message");
    name.setCustomValidity(name.value.trim().length >= 2 ? "" : "Please enter a name with at least two characters.");
    message.setCustomValidity(message.value.trim().length >= 15 ? "" : "Please add at least 15 characters to your message.");
    if (!form.reportValidity()) {
      setStatus("invalid");
      return;
    }
    setStatus("validated");
  }
  return <section className="contact-section section-anchor" id="contact"><div className="container contact-layout">
    <div className="contact-copy"><span className="eyebrow"><span className="eyebrow-line" /> A LOVELY WAY TO GET STARTED</span><h2>Try PHOTOSTUDIO<br /><em>for your studio.</em></h2><p>Request a free trial and see how QR sharing, client galleries, and studio tools can fit into your workflow.</p><div className="contact-detail"><span className="contact-detail-icon"><MessageCircle size={18} /></span><div><span>Have a question?</span><strong>We’d love to hear from you.</strong></div></div><span className="contact-asterisk">✳</span></div>
    <form className="contact-form" noValidate onInput={(event) => { event.target.setCustomValidity(""); if (status) setStatus(""); }} onSubmit={handleSubmit}><div className="form-top"><span>YOUR STUDIO, YOUR NEEDS</span><span>01 — 05</span></div><div className="form-row"><label htmlFor="contact-name">Your name<input id="contact-name" name="name" placeholder="How should we address you?" minLength="2" maxLength="80" required autoComplete="name" /></label><label htmlFor="contact-email">Email address<input id="contact-email" name="email" type="email" placeholder="you@yourstudio.com" maxLength="254" required autoComplete="email" /></label></div><div className="form-row"><label htmlFor="contact-phone">Phone number <span className="optional">(optional)</span><input id="contact-phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" pattern="[+0-9(). -]{7,20}" title="Enter 7–20 characters using numbers and common phone punctuation." autoComplete="tel" /></label><label htmlFor="contact-subject">What can we help with?<select id="contact-subject" name="subject" value={topic} onChange={(event) => setTopic(event.target.value)} required><option value="">Choose a topic</option><option value="Free trial request">Free trial request</option><option value="Studio platform">Studio platform</option><option value="Plans and pricing">Plans and pricing</option><option value="Product support">Product support</option><option value="Starter">Starter plan</option><option value="Professional">Professional plan</option><option value="Enterprise">Enterprise plan</option><option value="Something else">Something else</option></select></label></div><label htmlFor="contact-message">Your message<textarea id="contact-message" name="message" rows="3" placeholder="Tell us a little about your studio..." minLength="15" maxLength="1000" required /></label><div className="form-bottom"><button className="button" type="submit">{status === "validated" ? "Details ready" : "Prepare inquiry"}{status === "validated" ? <Check size={16} /> : <ArrowUpRight size={16} />}</button><span role={status === "invalid" ? "alert" : "status"} aria-live={status === "invalid" ? "assertive" : "polite"}>{status === "invalid" ? "Please review the highlighted fields and try again." : status === "validated" ? "Your details passed validation. Nothing has been sent or stored; a form service is needed to receive inquiries." : "This form checks your details locally; it does not send or store them."}</span></div></form>
  </div></section>;
}

function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-main">
    <div className="footer-brand"><Logo light /><p>A little more ease behind the lens. Thoughtful tools for photography studios, and a lovely experience for everyone in front of it.</p><div className="footer-shortcuts"><Link to="/products/client-galleries" aria-label="Explore client galleries"><ImageIcon size={16} /></Link><Link to="/solutions/wedding-photography" aria-label="Explore wedding photography"><Aperture size={16} /></Link><Link to="/#contact" aria-label="Contact us"><MessageCircle size={16} /></Link></div></div>
    <div className="footer-col"><span>EXPLORE</span><Link to="/">Home</Link><Link to="/#products">Products</Link><Link to="/#solutions">Solutions</Link><Link to="/#features">Features</Link><Link to="/#pricing">Pricing</Link></div>
    <div className="footer-col"><span>THE TOOLKIT</span><Link to="/products/client-galleries">Client galleries</Link><Link to="/products/photo-selection">Photo selection</Link><Link to="/products/digital-delivery">Digital delivery</Link><Link to="/products/studio-management">Studio management</Link></div>
    <div className="footer-col"><span>SOLUTIONS</span><Link to="/solutions/wedding-photography">Wedding photography</Link><Link to="/solutions/school-photography">School photography</Link><Link to="/solutions/event-photography">Event photography</Link><Link to="/solutions/portrait-photography">Portrait photography</Link><Link to="/solutions/sports-photography">Sports photography</Link><Link to="/solutions/corporate-photography">Corporate photography</Link></div>
    <div className="footer-col"><span>LET’S CONNECT</span><Link to="/#contact">Contact us</Link><Link to="/#faq">Frequently asked questions</Link><Link to="/#about">About PHOTOSTUDIO</Link></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} PHOTOSTUDIO. Made for moments that matter.</span><span>DESIGNED WITH A LITTLE MORE <Heart size={12} fill="currentColor" /> IN EVERY DETAIL</span></div></div></footer>;
}

function HomePage() {
  const [selectedPlan, setSelectedPlan] = useState("");
  useEffect(() => {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  const selectPlan = (plan) => {
    setSelectedPlan(plan);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };
  return <main><Hero /><Numbers /><Products /><Solutions /><HowItWorks /><Features /><Gallery /><StudioStories /><Pricing selectedPlan={selectedPlan} onSelectPlan={selectPlan} /><FAQ /><Contact selectedPlan={selectedPlan} /></main>;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function NotFound() {
  return <main className="not-found-page"><div className="container"><span className="eyebrow"><span className="eyebrow-line" /> A DIFFERENT FRAME</span><h1>That page isn’t here.</h1><p>Let’s get you back to the moments that matter.</p><Link to="/" className="button">Back to home <ArrowUpRight size={16} /></Link></div></main>;
}

function App() {
  const location = useLocation();
  useEffect(() => {
    if (location.pathname === "/") {
      document.title = "PHOTOSTUDIO — Your photography business, beautifully managed";
    }
  }, [location.pathname]);
  return <>
    <ScrollToTop />
    <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/products/:slug" element={<ProductPage />} />
      <Route path="/solutions/:slug" element={<SolutionPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
  </>;
}

export default App;
