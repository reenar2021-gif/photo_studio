import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ImageFrame from "./ImageFrame.jsx";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays, Check,
  ChevronDown, CloudDownload, Download, Heart, Image, LockKeyhole, Mail,
  MessageCircle, QrCode, Share2, ShieldCheck, Sparkles, Users, Video,
} from "lucide-react";

const photos = {
  wedding: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85",
  couple: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=80",
  portrait: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
  family: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=700&q=80",
  event: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=700&q=80",
  outdoors: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=700&q=80",
  birthday: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=700&q=80",
  video: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=700&q=80",
};

const pages = {
  "client-galleries": {
    name: "Client Galleries",
    eyebrow: "A PRIVATE PLACE FOR EVERY STORY",
    title: "Every Memory, Beautifully Organized.",
    description: "Create beautiful online galleries where clients can explore, view and access their event photographs.",
    image: photos.wedding,
    alt: "Newlyweds sharing a quiet moment together",
    cta: "Create Your First Gallery",
    summary: "A polished, private home for every event—from the first preview to the final download.",
    features: [
      [LockKeyhole, "Private client galleries", "Give every client a dedicated space for their photographs."],
      [ShieldCheck, "Password protection", "Add a private access layer before sharing a collection."],
      [CalendarDays, "Event-based organization", "Keep each celebration, portrait session, and delivery together."],
      [Share2, "Simple sharing links", "Send one clear link clients can revisit whenever they need it."],
      [QrCode, "QR code access", "Help guests reach an event gallery with a quick scan."],
      [Image, "A lovely mobile view", "Let clients browse comfortably on the device they already use."],
      [Download, "Download permissions", "Choose how clients can access their finished photographs."],
      [Sparkles, "Your studio's look", "Make the gallery feel like a natural extension of your brand."],
    ],
    steps: ["Create an event gallery", "Add and arrange photographs", "Share a private link or QR code"],
    benefits: ["One organized home for every event", "A considered experience on mobile and desktop", "Fewer repeated requests for links and files"],
    faqs: [
      ["Can I keep a gallery private?", "Yes. Create private event galleries and add password protection before sharing access with clients."],
      ["Can guests open a gallery from a QR code?", "Yes. Share an event gallery with a link or QR code so guests can reach it from their own devices."],
      ["Can clients download their photographs?", "Gallery download permissions let you choose the access that suits each delivery."],
    ],
  },
  "photo-selection": {
    name: "Photo Selection",
    eyebrow: "A BETTER WAY TO PROOF",
    title: "Make Photo Selection Simple.",
    description: "Give your clients an easy way to review, shortlist and approve their favourite photographs.",
    image: photos.couple,
    alt: "A couple celebrating in a sunlit garden",
    cta: "Explore Photo Selection",
    summary: "Bring proofing out of scattered messages and into one clear client workflow.",
    features: [
      [Heart, "Favourite photographs", "Clients can mark the images they want to keep close."],
      [Check, "Select and deselect", "Build a shortlist together, with room to change their mind."],
      [BadgeCheck, "A clear approval workflow", "Move a selection from client review to photographer approval."],
      [Users, "Photographer review", "See each client's choices before preparing the final set."],
      [CalendarDays, "Selection status", "Know what has been viewed, saved, or sent for review."],
      [Image, "Album selection", "Gather the chosen frames for a print or album conversation."],
      [CloudDownload, "Download selected photos", "Make approved images easy to retrieve when they're ready."],
      [MessageCircle, "Client feedback", "Keep notes and image feedback close to the selection."],
    ],
    steps: ["Share a proofing gallery", "Client chooses and leaves feedback", "Review, approve, and prepare the final set"],
    benefits: ["A shortlist everyone can understand", "Clearer handoffs from client to photographer", "Less time searching through email threads"],
    faqs: [
      ["Can a client change their selection?", "Clients can select and deselect images while their gallery is open for review."],
      ["How do I know when a selection is ready?", "A visible selection status helps both sides understand what is ready for photographer review."],
      ["Can selections be used for an album?", "Use the final shortlist as a starting point for album planning and final image delivery."],
    ],
  },
  "studio-management": {
    name: "Studio Management",
    eyebrow: "YOUR WORK, IN GOOD ORDER",
    title: "Manage Your Photography Business in One Place.",
    description: "Keep customers, bookings, people, and payments moving together in a workspace made for photography studios.",
    image: photos.event,
    alt: "A warm, intimate celebration set for an evening event",
    cta: "Manage Your Studio",
    summary: "A practical overview of the work behind the images, without losing sight of the people in front of the camera.",
    features: [
      [Users, "Customer management", "Keep client details and conversations easy to find."],
      [CalendarDays, "Event and booking management", "Track event plans, upcoming sessions, and booking details."],
      [BadgeCheck, "Photographer and staff management", "Keep assignments and studio responsibilities visible."],
      [Check, "Task tracking", "Give the next important step a clear owner and status."],
      [Image, "Invoice management", "Keep invoice details beside the work they belong to."],
      [ArrowDown, "Payment tracking", "See what has been recorded and what still needs attention."],
      [Sparkles, "Business reports", "Bring useful studio activity into one considered overview."],
      [CalendarDays, "Revenue and event calendar", "Review event timing and revenue patterns at a glance."],
    ],
    steps: ["Add a client and booking", "Assign people, tasks, and event details", "Review payments and business activity"],
    benefits: ["One place to check what's happening next", "Clearer coordination across the studio", "A calmer view of the business behind each shoot"],
    faqs: [
      ["What can I track in the studio workspace?", "Customer details, events, bookings, tasks, staffing, invoices, and payment status can be organized together."],
      ["Can I see upcoming bookings?", "An event calendar gives your studio a clear view of scheduled work."],
      ["Does the dashboard show revenue analytics?", "The dashboard layout is illustrative. Live revenue and event reporting require a connection to your studio data."],
    ],
  },
  "digital-delivery": {
    name: "Digital Delivery",
    eyebrow: "FROM YOUR STUDIO TO THEIR SCREEN",
    title: "Deliver Memories Without the Hassle.",
    description: "Send finished photographs and films through secure, client-ready galleries that are simple to open and revisit.",
    image: photos.outdoors,
    alt: "Golden evening light falling over an open landscape",
    cta: "Explore Digital Delivery",
    summary: "Give every finished collection a smooth handoff, from the first notification to the final download.",
    features: [
      [Download, "Digital photo delivery", "Deliver finished photographs in a clear, client-friendly collection."],
      [CloudDownload, "Online downloads", "Let clients access their delivered files without a long email chain."],
      [Share2, "Private sharing links", "Share a delivery through a private, easy-to-revisit link."],
      [QrCode, "QR code sharing", "Offer a quick way into the gallery at an event or in print."],
      [Image, "High-resolution photographs", "Make full-quality image delivery part of the client handoff."],
      [Video, "Video and digital albums", "Keep films and digital album experiences alongside photographs."],
      [LockKeyhole, "Download access control", "Set access around the delivery you have prepared."],
      [Mail, "Customer notifications", "Let clients know when a finished collection is ready to view."],
    ],
    steps: ["Prepare the finished collection", "Set access and notify your client", "Client opens, views, and downloads"],
    benefits: ["One straightforward place to receive finished work", "Private access that suits each client handoff", "Photography and films delivered together"],
    faqs: [
      ["Can I deliver videos as well as photos?", "Yes. The delivery experience is designed to include highlight videos and digital albums alongside photographs."],
      ["How can a client access their delivery?", "Share a private gallery link or a QR code, then set the download access for that collection."],
      ["Will clients know when files are ready?", "Customer notifications can be part of the delivery workflow when a finished gallery is ready to view."],
    ],
  },
};

const relatedProducts = [
  ["client-galleries", "Client Galleries", "A private home for every event."],
  ["photo-selection", "Photo Selection", "A clearer way to choose the keepers."],
  ["studio-management", "Studio Management", "The moving parts of your studio, together."],
  ["digital-delivery", "Digital Delivery", "A simpler finish to every project."],
];

const selectionPhotos = [
  ["A quiet, happy moment", photos.couple],
  ["The garden ceremony", photos.wedding],
  ["The people we love", photos.family],
  ["After the celebration", photos.event],
  ["Evening portraits", photos.portrait],
  ["A little more sunshine", photos.outdoors],
];

function ActionLink({ children, to, secondary = false }) {
  return <Link className={`button ${secondary ? "button-secondary" : ""}`} to={to}>{children}<ArrowUpRight size={16} /></Link>;
}

function ProductPreview({ slug }) {
  const [selected, setSelected] = useState([0, 2]);
  const [deliveryStep, setDeliveryStep] = useState(0);
  const [linkCopied, setLinkCopied] = useState(false);
  const [linkCopyError, setLinkCopyError] = useState(false);
  const [reviewSent, setReviewSent] = useState(false);
  if (slug === "photo-selection") {
    const togglePhoto = (index) => {
      setReviewSent(false);
      setSelected((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
    };
    return <div className="selection-preview" aria-label="Interactive photo selection preview with illustrative gallery content">
      <div className="preview-toolbar"><div><span className="preview-eyebrow">INTERACTIVE PREVIEW · SAMPLE GALLERY</span><strong>Meera & Arjun <span>— Wedding</span></strong></div><span className="selection-count">{selected.length} selected</span></div>
      <div className="selection-gallery">{selectionPhotos.map(([name, src], index) => <button key={name} className={`selection-photo ${selected.includes(index) ? "photo-selected" : ""}`} onClick={() => togglePhoto(index)} aria-pressed={selected.includes(index)} aria-label={`${selected.includes(index) ? "Deselect" : "Select"} ${name}`}><ImageFrame src={src} alt={name} className="selection-photo-media" /><span className="selection-heart"><Heart size={15} fill={selected.includes(index) ? "currentColor" : "none"} /></span><span className="selection-photo-name">{name}</span></button>)}</div>
      <div className="preview-footer"><span><Check size={15} /> {reviewSent ? "Sent to photographer for review" : "Selection in progress"}</span><div><button type="button" onClick={() => { setSelected([]); setReviewSent(false); }}>Clear selection</button><button type="button" className="selection-submit" disabled={!selected.length || reviewSent} onClick={() => setReviewSent(true)}>{reviewSent ? "Sent" : "Send for review"}</button></div></div>
    </div>;
  }
  if (slug === "studio-management") {
    return <div className="studio-preview" aria-label="Illustrative studio management dashboard with demo data">
      <div className="studio-sidebar"><span className="studio-mark">PS</span><span className="studio-nav-active"><Image size={15} /> Overview</span><span><Users size={15} /> Clients</span><span><CalendarDays size={15} /> Events</span><span><BadgeCheck size={15} /> Tasks</span></div>
      <div className="studio-main"><div className="studio-welcome"><div><span className="preview-eyebrow">DEMO DATA · PREVIEW ONLY</span><strong>Good morning, studio.</strong></div><span className="studio-avatar">S</span></div>
        <div className="studio-metrics"><article><span>Upcoming events</span><strong>08</strong><small>Across the next 30 days</small></article><article><span>Tasks to review</span><strong>12</strong><small>4 due this week</small></article><article><span>Invoices pending</span><strong>05</strong><small>Payment status overview</small></article></div>
        <div className="studio-chart"><div className="chart-heading"><strong>Studio activity</strong><span>Illustrative overview</span></div><div className="chart-bars" aria-hidden="true">{[35, 54, 43, 74, 58, 88, 65, 77, 49, 92, 67, 83].map((height, index) => <i style={{ height: `${height}%` }} key={index} />)}</div><div className="chart-months"><span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>SEP</span><span>NOV</span></div></div>
        <div className="studio-next"><span><CalendarDays size={16} /> NEXT ON THE CALENDAR</span><strong>Olivia & Sam · Wedding</strong><small>Saturday, 24 May · 3 tasks in progress</small></div>
        <div className="studio-table"><div><strong>Recent studio work</strong><span>Preview projects</span></div><p><span>Portrait session</span><i>Selection review</i><b>In progress</b></p><p><span>Spring celebrations</span><i>Gallery delivery</i><b>Ready</b></p></div>
      </div>
    </div>;
  }
  if (slug === "digital-delivery") {
    const deliverySteps = [
      ["Gallery prepared", "Your final photographs are arranged and ready.", Image],
      ["Private link shared", "A secure gallery link is sent to your client.", Share2],
      ["Client notified", "A delivery note lets them know their memories are ready.", Mail],
      ["Photos downloaded", "The finished files are available to revisit.", Download],
    ];
    const StepIcon = deliverySteps[deliveryStep][2];
    return <div className="delivery-preview" aria-label="Interactive digital delivery workflow">
      <div className="delivery-preview-header"><span className="delivery-lock"><LockKeyhole size={17} /></span><div><span className="preview-eyebrow">DEMO DELIVERY · PREVIEW</span><strong>A family portrait collection</strong></div><span className="delivery-live">PREVIEW</span></div>
      <div className="delivery-artwork"><ImageFrame src={photos.family} alt="Family enjoying an outdoor moment" /><div className="delivery-file"><Image size={18} /><span><strong>Family portraits</strong><small>High-resolution photographs</small></span><Check size={16} /></div></div>
      <div className="delivery-status"><div className="delivery-status-icon"><StepIcon size={20} /></div><div><span className="preview-eyebrow">STEP {String(deliveryStep + 1).padStart(2, "0")} OF 04</span><strong>{deliverySteps[deliveryStep][0]}</strong><p>{deliverySteps[deliveryStep][1]}</p></div></div>
      <div className="delivery-step-controls">{deliverySteps.map(([label], index) => <button key={label} className={index === deliveryStep ? "delivery-step-active" : ""} onClick={() => setDeliveryStep(index)} aria-current={index === deliveryStep ? "step" : undefined} aria-label={`Show step ${index + 1}: ${label}`} />)}</div>
    </div>;
  }
  return <div className="gallery-preview" aria-label="Illustrative private client gallery preview">
    <div className="gallery-preview-top"><div><span className="preview-eyebrow">A PRIVATE CLIENT GALLERY</span><strong>The beginning of forever</strong></div><span className="gallery-private"><LockKeyhole size={13} /> PRIVATE</span></div>
    <div className="gallery-preview-photos"><ImageFrame src={photos.wedding} alt="Couple in a garden wedding portrait" /><div className="gallery-preview-stack"><ImageFrame src={photos.couple} alt="Wedding guests celebrating together" /><ImageFrame src={photos.outdoors} alt="Sunlit countryside" /></div></div>
    <div className="gallery-preview-bottom"><span><Image size={15} /> A private photo collection</span><span><QrCode size={15} /> Scan to open gallery</span><button type="button" aria-label={linkCopied ? "Gallery preview link copied" : "Copy gallery preview link"} onClick={async () => {
      try {
        await navigator.clipboard.writeText(`${window.location.origin}/products/client-galleries#preview`);
        setLinkCopied(true);
        setLinkCopyError(false);
      } catch {
        setLinkCopied(false);
        setLinkCopyError(true);
      }
    }}>{linkCopied ? <Check size={14} /> : <Share2 size={14} />}{linkCopied ? "Link copied" : "Share gallery"}</button></div>
    {linkCopyError && <p className="gallery-copy-error" role="status">Copy wasn’t available here. You can share this gallery preview from your browser’s address bar.</p>}
  </div>;
}

function ProductFaq({ items }) {
  const [open, setOpen] = useState(0);
  return <div className="detail-faq-list">{items.map(([question, answer], index) => <article className={`detail-faq-item ${open === index ? "detail-faq-open" : ""}`} key={question}>
    <button aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}><span>{question}</span><ChevronDown size={17} /></button><div className="detail-faq-answer"><p>{answer}</p></div>
  </article>)}</div>;
}

export default function ProductPage() {
  const { slug } = useParams();
  const page = pages[slug];
  useEffect(() => {
    if (page) document.title = `${page.name} | PHOTOSTUDIO`;
  }, [page]);
  if (!page) return <main className="not-found-page"><div className="container"><h1>That product isn’t here.</h1><p>Choose a product to find your way back.</p><Link className="button" to="/#products">Explore products <ArrowUpRight size={16} /></Link></div></main>;
  const related = relatedProducts.filter(([key]) => key !== slug);
  return <main className={`detail-page product-page product-${slug}`}>
    <div className="container">
      <nav className="detail-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronDown size={13} /><Link to="/#products">Products</Link><ChevronDown size={13} /><span aria-current="page">{page.name}</span></nav>
      <section className="detail-hero">
        <div className="detail-hero-copy"><span className="eyebrow"><span className="eyebrow-line" /> {page.eyebrow}</span><h1>{page.title}</h1><p>{page.description}</p><div className="detail-hero-actions"><ActionLink to="/#contact">{page.cta}</ActionLink><ActionLink to="#preview" secondary>See how it works</ActionLink></div><div className="detail-hero-note"><ShieldCheck size={16} /> Thoughtful tools for independent photography studios</div></div>
        <div className="detail-hero-image"><ImageFrame src={page.image} alt={page.alt} loading="eager" /><span className="detail-image-caption">PHOTOSTUDIO <i>·</i> MADE FOR THE MOMENTS THAT MATTER</span></div>
      </section>
    </div>
    <section className="detail-intro"><div className="container detail-intro-inner"><span className="eyebrow"><span className="eyebrow-line" /> {page.name.toUpperCase()}</span><h2>{page.summary}</h2><p>Give your clients a clear, considered experience at every step—while keeping the work behind each image in good order.</p></div></section>
    <section className="detail-features"><div className="container"><div className="detail-section-heading"><div><span className="eyebrow"><span className="eyebrow-line" /> MADE FOR YOUR EVERYDAY</span><h2>Everything you need.<br /><em>Nothing in the way.</em></h2></div><p>Small, thoughtful details make a real difference to the way you work—and to how clients remember the experience.</p></div>
      <div className="detail-feature-grid">{page.features.map(([Icon, title, text], index) => <article className="detail-feature" key={title}><span className="detail-feature-icon"><Icon size={19} strokeWidth={1.6} /></span><span className="detail-feature-count">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>
    <section className={`detail-preview-section preview-${slug}`} id="preview"><div className="container detail-preview-layout"><div className="detail-preview-copy"><span className="eyebrow"><span className="eyebrow-line" /> A CLOSER LOOK</span><h2>{slug === "photo-selection" ? "A shortlist that feels like a conversation." : slug === "studio-management" ? "A clearer view of your studio day." : slug === "digital-delivery" ? "A thoughtful handoff, from start to finish." : "A gallery that feels like yours."}</h2><p>{slug === "photo-selection" ? "Clients can mark favourites and refine their choices. You can see the selection, review feedback, and move ahead with confidence." : slug === "studio-management" ? "Keep bookings, team tasks, invoice status, and upcoming events in view—without losing the human details." : slug === "digital-delivery" ? "Follow a simple delivery path from the prepared gallery to the moment your client opens their finished photographs." : "Give every event its own polished, private space, ready to explore on desktop or mobile."}</p><ul>{page.benefits.slice(0, 3).map((benefit) => <li key={benefit}><Check size={15} />{benefit}</li>)}</ul></div><ProductPreview slug={slug} /></div></section>
    <section className="detail-how"><div className="container"><div className="detail-section-heading detail-how-heading"><div><span className="eyebrow"><span className="eyebrow-line" /> A SIMPLE WAY THROUGH</span><h2>Three steps.<br /><em>A better handoff.</em></h2></div><p>Keep the experience natural for your clients and manageable for your studio.</p></div><div className="detail-steps">{page.steps.map((step, index) => <article key={step}><span>0{index + 1}</span><div><h3>{step}</h3><p>{index === 0 ? "Start with the client, event, or finished collection you are working on." : index === 1 ? "Add the details and give clients a clear next step." : "Keep the work moving with an easy-to-follow finish."}</p></div><ArrowRight size={18} /></article>)}</div></div></section>
    <section className="detail-benefits"><div className="container detail-benefits-layout"><div><span className="eyebrow"><span className="eyebrow-line" /> A LITTLE MORE EASE</span><h2>More time for<br /><em>the work you love.</em></h2></div><div className="detail-benefit-list">{page.benefits.map((benefit, index) => <p key={benefit}><span>0{index + 1}</span>{benefit}<Check size={16} /></p>)}</div></div></section>
    <section className="detail-related"><div className="container"><div className="detail-section-heading"><div><span className="eyebrow"><span className="eyebrow-line" /> WORKS BEAUTIFULLY TOGETHER</span><h2>A few good things<br /><em>for your toolkit.</em></h2></div><Link className="text-link" to="/#products">All products <ArrowUpRight size={15} /></Link></div><div className="related-product-list">{related.map(([key, name, text], index) => <Link to={`/products/${key}`} key={key} className="related-product"><span>0{index + 1}</span><div><h3>{name}</h3><p>{text}</p></div><ArrowUpRight size={17} /></Link>)}</div></div></section>
    <section className="detail-faq-section"><div className="container detail-faq-layout"><div><span className="eyebrow"><span className="eyebrow-line" /> GOOD TO KNOW</span><h2>A few questions,<br /><em>answered.</em></h2><p>Need a hand figuring out what suits your studio? <Link to="/#contact">Talk to us <ArrowUpRight size={13} /></Link></p></div><ProductFaq items={page.faqs} /></div></section>
    <section className="detail-final-cta"><div className="container detail-final-inner"><div><span className="eyebrow"><span className="eyebrow-line" /> READY WHEN YOU ARE</span><h2>Make room for<br /><em>what matters.</em></h2><p>See how a more considered workflow can fit your photography business.</p></div><ActionLink to="/#contact">{page.cta}</ActionLink></div></section>
  </main>;
}
