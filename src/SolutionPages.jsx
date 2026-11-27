import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ImageFrame from "./ImageFrame.jsx";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays, Check, ChevronDown,
  ChevronRight, Image, LockKeyhole, Share2,
} from "lucide-react";

const solutions = {
  "wedding-photography": {
    name: "Wedding Photography",
    eyebrow: "FOR THE DAYS THEY'LL KEEP FOREVER",
    title: "Every chapter of their day, beautifully brought together.",
    description: "From first look to final dance, give couples and their guests a considered way to discover, select, and relive the photographs.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1500&q=85",
    alt: "A couple sharing a joyful moment at their wedding",
    features: ["Private galleries for each couple", "Client favourites and photo selection", "Download controls for the final collection", "Shareable guest links and QR access"],
    workflow: ["Create a gallery for the couple", "Share previews and collect favourites", "Deliver the finished photographs"],
    benefits: ["One polished place for the whole celebration", "A clearer proofing and approval conversation", "A personal handoff clients can return to"],
    product: "client-galleries",
  },
  "school-photography": {
    name: "School Photography",
    eyebrow: "FOR THE LITTLE MOMENTS THAT ADD UP",
    title: "School photo days, a little easier for everyone.",
    description: "Keep class sessions organized and give families a simple, private way to find and receive their students' photographs.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1500&q=85",
    alt: "Students learning together in a bright classroom",
    features: ["Event and class-based gallery organization", "Private access for family photo collections", "QR codes to make gallery access straightforward", "Download access managed by your studio"],
    workflow: ["Organize a school and photo-day event", "Prepare class or family galleries", "Share private access with each family"],
    benefits: ["Less confusion across multiple sessions", "A simple path from photo day to family", "Clearer organization for repeat school visits"],
    product: "studio-management",
  },
  "event-photography": {
    name: "Event Photography",
    eyebrow: "FOR THE MOMENTS THAT BRING US TOGETHER",
    title: "Make every event gallery feel like part of the celebration.",
    description: "From private gatherings to busy event days, help guests find, view, and download the moments they were there for.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1500&q=85",
    alt: "Guests gathered together at a warmly lit event",
    features: ["Separate galleries for each event", "Fast sharing through a QR code or private link", "Mobile-friendly guest browsing", "Permission-aware photo downloads"],
    workflow: ["Set up an event gallery", "Share access with guests", "Keep photographs available for viewing"],
    benefits: ["Guests can find the event, not an inbox", "One link is easy to share in the room", "Your studio keeps a consistent client handoff"],
    product: "digital-delivery",
  },
  "portrait-photography": {
    name: "Portrait Photography",
    eyebrow: "FOR THE WAY THEY WANT TO BE REMEMBERED",
    title: "Give every portrait session a personal finish.",
    description: "Create a calm space for clients to review their portraits, share preferences, and receive the images they love.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1500&q=85",
    alt: "A relaxed portrait in soft natural light",
    features: ["A dedicated gallery for every sitting", "Private image review and client favourites", "A clear route from selection to delivery", "Studio branding throughout the experience"],
    workflow: ["Prepare a private session gallery", "Review favourites together", "Deliver the selected portraits"],
    benefits: ["A thoughtful experience from first preview", "Fewer scattered selection notes", "An individual gallery for each client"],
    product: "photo-selection",
  },
  "sports-photography": {
    name: "Sports Photography",
    eyebrow: "FOR EVERY EFFORT BEHIND THE SCORE",
    title: "Bring the action closer to every player and family.",
    description: "Keep team and event photographs organized, then share a simple way for players and families to revisit the day.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1500&q=85",
    alt: "Athletes competing on a track in the late afternoon",
    features: ["Event-based galleries for matches and meets", "Shareable team and family access", "QR code sharing at the venue", "Download controls for finished images"],
    workflow: ["Create a team or event collection", "Share the gallery with players and families", "Deliver selected photographs after the event"],
    benefits: ["Keep each match or meet in one place", "Make gallery access easy on the sideline", "Give families a natural way to revisit the action"],
    product: "client-galleries",
  },
  "corporate-photography": {
    name: "Corporate Photography",
    eyebrow: "FOR THE PEOPLE AND IDEAS AT WORK",
    title: "Deliver polished event photography, ready to share.",
    description: "Give teams and event organizers a private, well-ordered way to review and receive the photographs that tell their story.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1500&q=85",
    alt: "A company event with colleagues gathering to celebrate",
    features: ["Private delivery for each organization", "Event and session-based organization", "Photo selection and approval for teams", "High-resolution downloads with access controls"],
    workflow: ["Organize the event and client details", "Share a review gallery with the team", "Deliver approved images to the right people"],
    benefits: ["A professional handoff for every event", "A shared place for review and approval", "Clearer organization across client projects"],
    product: "studio-management",
  },
};

const solutionLinks = [
  ["wedding-photography", "Wedding"],
  ["school-photography", "School"],
  ["event-photography", "Events"],
  ["portrait-photography", "Portraits"],
  ["sports-photography", "Sports"],
  ["corporate-photography", "Corporate"],
];

function SolutionFaq({ name }) {
  const [open, setOpen] = useState(0);
  const questions = [
    [`How does PHOTOSTUDIO help with ${name.toLowerCase()}?`, "Organize event work, share private galleries, and give clients a clear way to review or receive photographs."],
    ["Can I control who can open a gallery?", "Use private gallery access and sharing controls to shape how each collection is delivered."],
    ["Can I make galleries easy to open on a phone?", "The gallery experience is designed to work across mobile and desktop, with share links and QR access."],
  ];
  return <div className="solution-faq-list">{questions.map(([question, answer], index) => <article className={`detail-faq-item ${open === index ? "detail-faq-open" : ""}`} key={question}>
    <button aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}><span>{question}</span><ChevronDown size={17} /></button><div className="detail-faq-answer"><p>{answer}</p></div>
  </article>)}</div>;
}

export default function SolutionPage() {
  const { slug } = useParams();
  const solution = solutions[slug];
  useEffect(() => {
    if (solution) document.title = `${solution.name} | PHOTOSTUDIO`;
  }, [solution]);
  if (!solution) return <main className="not-found-page"><div className="container"><h1>That solution isn’t here.</h1><p>Explore the ways PHOTOSTUDIO can support your work.</p><Link className="button" to="/#solutions">Explore solutions <ArrowUpRight size={16} /></Link></div></main>;
  return <main className="detail-page solution-page">
    <div className="container">
      <nav className="detail-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronDown size={13} /><Link to="/#solutions">Solutions</Link><ChevronDown size={13} /><span aria-current="page">{solution.name}</span></nav>
      <section className="solution-detail-hero"><div className="solution-detail-copy"><span className="eyebrow"><span className="eyebrow-line" /> {solution.eyebrow}</span><h1>{solution.title}</h1><p>{solution.description}</p><div className="detail-hero-actions"><Link className="button" to="/#contact">Talk about your workflow <ArrowUpRight size={16} /></Link><Link className="text-link" to={`/products/${solution.product}`}>Explore {solution.product === "client-galleries" ? "Client Galleries" : solution.product === "photo-selection" ? "Photo Selection" : solution.product === "digital-delivery" ? "Digital Delivery" : "Studio Management"} <ArrowRight size={15} /></Link></div><div className="solution-trust-note"><LockKeyhole size={15} /> Private galleries. Your studio, in control.</div></div><div className="solution-detail-image"><ImageFrame src={solution.image} alt={solution.alt} loading="eager" /><span>{solution.name.toUpperCase()} <i>·</i> PHOTOSTUDIO</span></div></section>
    </div>
    <section className="solution-detail-intro"><div className="container solution-intro-inner"><span className="eyebrow"><span className="eyebrow-line" /> A WORKFLOW THAT FITS</span><h2>More considered tools<br /><em>for the work you do.</em></h2><p>Every kind of photography has its own rhythm. Build a client experience that respects yours, from the first gallery to the final delivery.</p></div></section>
    <section className="solution-feature-section"><div className="container solution-feature-layout"><div><span className="eyebrow"><span className="eyebrow-line" /> THE DETAILS THAT HELP</span><h2>Thoughtful features.<br /><em>Familiar workflow.</em></h2><p>Keep the practical work close to the photographs and people that matter.</p><Link className="button button-secondary" to={`/products/${solution.product}`}>See the platform <ArrowUpRight size={16} /></Link></div><div className="solution-feature-list">{solution.features.map((feature, index) => <article key={feature}><span>0{index + 1}</span><Check size={16} /><h3>{feature}</h3></article>)}</div></div></section>
    <section className="solution-workflow"><div className="container"><div className="detail-section-heading"><div><span className="eyebrow"><span className="eyebrow-line" /> FROM SESSION TO SHARED STORY</span><h2>A workflow that<br /><em>feels natural.</em></h2></div><p>Keep the moving parts simple. Your clients see the next step; your studio keeps the wider picture.</p></div><div className="solution-workflow-steps">{solution.workflow.map((step, index) => {
      const Icon = [CalendarDays, Share2, Image][index];
      return <article key={step}><span className="workflow-index">0{index + 1}</span><span className="workflow-icon"><Icon size={20} /></span><h3>{step}</h3><p>{index === 0 ? "Start with a clear home for the client and the photographs." : index === 1 ? "Share a private link or bring the right people into the gallery." : "Finish with photographs ready to view, choose, or download."}</p>{index < 2 && <ChevronRight className="workflow-arrow" size={18} />}</article>;
    })}</div></div></section>
    <section className="solution-benefit-section"><div className="container solution-benefit-layout"><div><span className="eyebrow"><span className="eyebrow-line" /> A GOOD FIT FOR YOUR STUDIO</span><h2>Keep the focus<br /><em>on the moment.</em></h2><p>Spend less energy on the handoff and more on the work that brought everyone together.</p></div><div className="solution-benefit-list">{solution.benefits.map((benefit, index) => <p key={benefit}><span>0{index + 1}</span>{benefit}<BadgeCheck size={17} /></p>)}</div></div></section>
    <section className="solution-related"><div className="container"><div className="detail-section-heading"><div><span className="eyebrow"><span className="eyebrow-line" /> MADE FOR YOUR CRAFT</span><h2>Find your kind<br /><em>of photography.</em></h2></div><Link className="text-link" to="/#solutions">All solutions <ArrowUpRight size={15} /></Link></div><div className="solution-related-grid">{solutionLinks.filter(([key]) => key !== slug).map(([key, name]) => <Link to={`/solutions/${key}`} key={key}><span>{name} photography</span><ArrowUpRight size={16} /></Link>)}</div></div></section>
    <section className="solution-faq-section"><div className="container detail-faq-layout"><div><span className="eyebrow"><span className="eyebrow-line" /> GOOD TO KNOW</span><h2>A few questions,<br /><em>answered.</em></h2><p>Wondering how this fits your studio? <Link to="/#contact">Let’s talk <ArrowUpRight size={13} /></Link></p></div><SolutionFaq name={solution.name} /></div></section>
    <section className="detail-final-cta"><div className="container detail-final-inner"><div><span className="eyebrow"><span className="eyebrow-line" /> FIND YOUR FLOW</span><h2>Make your next<br /><em>handoff feel easy.</em></h2><p>Tell us what you photograph. We’ll help you explore a workflow that fits.</p></div><Link className="button" to="/#contact">Talk to our team <ArrowUpRight size={16} /></Link></div></section>
  </main>;
}
