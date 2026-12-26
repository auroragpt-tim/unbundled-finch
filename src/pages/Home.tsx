import { Link } from "wouter";

const featured = [
  { index: "01", title: "Extract", text: "Gather and prepare the client-provided source materials needed for the technical production task, preserving the original content." },
  { index: "02", title: "Organize", text: "Give complex records usable structure through sequencing, indexing, bookmarks, page labels, and internal hyperlinks." },
  { index: "03", title: "Deliver", text: "Check the technical output and provide searchable, navigable, carefully prepared files for client review and intended use." }
];
const services = [
  { name: "Table of Authorities", detail: "Marking, organizing, generating, and updating authorities supplied in a brief." },
  { name: "eBinder assembly", detail: "Sequenced documents, hierarchical bookmarks, and internal navigation." },
  { name: "Exhibit hyperlinking", detail: "Internal links that help readers find cited exhibits and sections." },
  { name: "PDF production", detail: "OCR, Bates numbering, page labels, indexing, and optimization." }
];
export default function Home() {
  return (
    <div className="uf-site">
      <section className="uf-hero">
        <div className="uf-shell uf-hero-grid">
          <div className="uf-hero-copy">
            <p className="uf-eyebrow uf-hero-eyebrow">Merchant chargeback recovery / In development</p>
            <h1>Recover what<br/>you can.<br/><em>Keep moving.</em></h1>
            <p className="uf-lede">We’re developing a service to help online merchants review chargebacks, spot gaps in order records, and organize evidence. You decide whether to respond and submit it through your payment processor.</p>
            <div className="uf-button-row">
              <Link href="/recovery" className="uf-button uf-button-dark">Explore chargeback recovery <span aria-hidden="true">→</span></Link>
              <Link href="/services" className="uf-button">Document production <span aria-hidden="true">→</span></Link>
            </div>
            <p className="uf-recovery-note"><strong>Proposed pricing:</strong> No upfront fees. No recovery, no fee. Service not yet accepting cases.</p>
          </div>
          <div className="uf-hero-art" aria-hidden="true">
            <div className="uf-art-index">UF / 01 <span>CLARITY THROUGH STRUCTURE</span></div>
            <div className="uf-art-center">
              <img src="/assets/finch-mark.svg" alt="" />
              <span className="uf-art-word">UNBUNDLED<br/>FINCH</span>
            </div>
            <div className="uf-art-line"><span /></div>
            <div className="uf-art-note">EXTRACT. ORGANIZE. DELIVER.<br/>PRESERVE THE CONTENT.</div>
          </div>
        </div>
      </section>
      <section className="uf-section uf-section-line uf-recovery-home">
        <div className="uf-shell uf-section-heading">
          <div><p className="uf-eyebrow">For e-commerce merchants</p><h2>No upfront fees.<br/><em>No recovery, no fee.</em></h2></div>
          <p>Under our proposed model, a recovery service fee would be a share of funds actually recovered on eligible cases. No guaranteed outcomes. Exact terms and eligibility will be agreed before work begins. <Link href="/recovery" className="uf-text-link">How recovery would work <span aria-hidden="true">→</span></Link></p>
        </div>
      </section>
      <section className="uf-values uf-section-line">
        <div className="uf-shell uf-values-grid">
          {featured.map((item) => <article key={item.index} className="uf-value">
            <span className="uf-eyebrow">{item.index}</span>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>)}
        </div>
      </section>
      <section className="uf-section">
        <div className="uf-shell">
          <div className="uf-section-heading">
            <div><p className="uf-eyebrow">Document production</p><h2>Structure That<br/><em>Serves The Reader.</em></h2></div>
            <p>Technical production for briefs, records, exhibits, and other client-provided legal materials. We work to your instructions—not independently on legal substance.</p>
          </div>
          <div className="uf-service-list">
            {services.map((s,i) => <Link key={s.name} href="/services" className="uf-service-row">
              <span className="uf-service-num">0{i+1}</span>
              <span className="uf-service-name">{s.name}</span>
              <span className="uf-service-detail">{s.detail}</span>
              <span className="uf-service-arrow" aria-hidden="true">↗</span>
            </Link>)}
          </div>
          <div className="uf-section-link"><Link href="/services">View all production services <span aria-hidden="true">→</span></Link></div>
        </div>
      </section>
      <section className="uf-section uf-section-line">
        <div className="uf-shell">
          <div className="uf-section-heading">
            <div><p className="uf-eyebrow">Finch services / Research & development</p><h2>Production Expertise.<br/><em>Engineering Perspective.</em></h2></div>
            <p>Alongside our planned merchant recovery service, we continue to focus on specialized document production and independent research into better ways to structure, process, and use information.</p>
          </div>
          <div className="uf-services-grid">
            <article className="uf-service-card">
              <span className="uf-eyebrow">01 / FINCH SERVICES</span>
              <h2>Document Production &amp; Litigation Support</h2>
              <p>Client-directed technical production for complex legal documents, records, exhibits, and electronic binders.</p>
              <Link href="/services" className="uf-text-link">Explore services <span aria-hidden="true">↗</span></Link>
            </article>
            <article className="uf-service-card">
              <span className="uf-eyebrow">02 / FINCH TECHNOLOGIES</span>
              <h2>Workflow Systems &amp; Applied Research</h2>
              <p>An independent research and development initiative exploring automation, AI-assisted document systems, and knowledge engineering.</p>
              <Link href="/technologies" className="uf-text-link">Explore technologies <span aria-hidden="true">↗</span></Link>
            </article>
          </div>
          <div className="uf-section-link"><Link href="/projects">View projects &amp; research <span aria-hidden="true">→</span></Link></div>
        </div>
      </section>
      <section className="uf-statement">
        <div className="uf-shell uf-statement-grid">
          <p className="uf-eyebrow">Our core principle</p>
          <div><blockquote>You Write It.<br/>We Preserve It.</blockquote>
          <p>If something is unclear, we ask rather than guess. You make the substantive decisions. We make the technical document work.</p>
          <Link href="/about" className="uf-text-link">Learn about our approach <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <section className="uf-final-cta">
        <div className="uf-shell uf-cta-inner">
          <div><p className="uf-eyebrow">Start a conversation</p><h2>Better evidence.<br/>Clearer decisions.</h2></div>
          <Link href="/recovery" className="uf-button uf-button-dark">Learn about recovery <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
  );
}
