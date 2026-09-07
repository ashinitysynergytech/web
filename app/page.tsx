import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import ContactUs from "@/components/ContactUs";
import NewsEventsShowcase from "@/components/NewsEventsShowcase";
import RecentProjects from "@/components/RecentProjects";
import fieldImage from "@/public/assets/images/undp-event.png";

const capabilities = [
  { number: "01", title: "Strategy & policy", copy: "Make the next decision with clarity.", details: "Research · Programme design · Stakeholder alignment" },
  { number: "02", title: "Products & systems", copy: "Turn a real need into something people can use.", details: "Service design · Software development · Digital transformation" },
  { number: "03", title: "Frontier technology", copy: "Find where emerging technology creates real value.", details: "AI · Web3 · Quantum technology" },
];

export default function Home() {
  return (
    <main id="main-content" className="home-redesign">
      <section className="studio-hero">
        <div className="site-container">
          <div className="studio-kicker"><span>Independent thinking. Shared ambition.</span><span>Strategy / Technology / Delivery</span></div>
          <h1>Ambition,<br /><span>made operational.</span></h1>
          <div className="studio-hero-bottom">
            <Link href="#capabilities" className="studio-scroll" aria-label="Explore our capabilities"><ArrowDown size={24} aria-hidden="true" /></Link>
            <p>We connect strategy, technology, and the people who turn ideas into progress.</p>
            <Link href="#contact" className="studio-button">Let’s build what’s next <ArrowUpRight size={20} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <section className="studio-partners" aria-labelledby="partners-title">
        <div className="site-container">
          <div className="studio-partner-heading"><h2 id="partners-title">Brands we partner with</h2><Link href="/partnerships">Better, together <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
          <RecentProjects />
        </div>
      </section>
      <section id="capabilities" className="studio-capabilities">
        <div className="site-container studio-capability-layout">
          <div className="studio-section-intro"><p className="eyebrow">What we do</p><h2>Good thinking.<br /><span>Real-world impact.</span></h2><p>From the first question to the final handover, we help institutions and ventures move forward.</p><Link href="/programs" className="text-link">Explore our programs <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
          <div className="studio-services">
            {capabilities.map((item) => <article className="studio-service" key={item.number}><span className="studio-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.copy}</p><span className="studio-service-details">{item.details}</span></div><MoveUpRight size={26} strokeWidth={1.2} aria-hidden="true" /></article>)}
          </div>
        </div>
      </section>
      <section className="studio-fieldwork">
        <div className="site-container studio-fieldwork-grid">
          <div className="studio-fieldwork-copy"><p className="eyebrow">Ideas meet the real world</p><h2>Progress starts<br />with people.</h2><p>We work across sectors, bringing research, technical depth, and practical delivery to the same table.</p><Link href="/about-us" className="studio-button studio-button-light">Meet Ashinity <ArrowUpRight size={20} aria-hidden="true" /></Link><span className="studio-fieldwork-note">Connected thinking. Collective progress.</span></div>
          <figure><div className="studio-fieldwork-image"><Image src={fieldImage} alt="Participants at a youth innovation gathering with UNDP leaders in Abuja" fill sizes="(max-width: 800px) 100vw, 50vw" /></div><figcaption><span>Youth innovation with UNDP leaders</span><span>Abuja · April 2025</span></figcaption></figure>
        </div>
      </section>
      <section className="studio-process">
        <div className="site-container"><div className="studio-process-heading"><p className="eyebrow">How we work</p><h2>A clear path forward.</h2></div><div className="studio-steps">
          <article><span>01 / Discover</span><h3>Ask better questions.</h3><p>Understand the challenge and define the change that matters.</p></article>
          <article><span>02 / Design</span><h3>Make the plan practical.</h3><p>Bring strategy, service, and technology into one clear scope.</p></article>
          <article><span>03 / Deliver</span><h3>Build for what comes next.</h3><p>Leave your team with something they can own and move forward.</p></article>
        </div></div>
      </section>
      <NewsEventsShowcase compact />
      <ContactUs />
    </main>
  );
}
