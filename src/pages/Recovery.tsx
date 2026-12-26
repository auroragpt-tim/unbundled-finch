import { Link } from "wouter";

const steps = [
  { title: "Review the dispute.", detail: "Confirm the dispute reason, response deadline, merchant authorization, and whether there is a factual basis for review. Cases without adequate evidence would be held rather than contested." },
  { title: "Organize the evidence.", detail: "Use relevant, authentic records through an approved channel. Reconcile the order, fulfillment and customer claim, identify missing information, and keep supporting and adverse findings visible." },
  { title: "Prepare for merchant review.", detail: "Prepare an evidence summary for the merchant to review. The merchant retains control of whether to contest and submit a response through its payment processor. The issuer or network decides the outcome." },
];

const questions = [
  { q: "What types of merchants is this for?", a: "Online retailers selling physical goods, including automotive parts, furniture, musical instruments and commercial equipment. Eligibility would depend on the dispute, available evidence, processor requirements and the agreed scope." },
  { q: "What if a dispute is legitimate?", a: "We would not contest a valid customer claim or invent evidence. Missing, conflicting or adverse records require review; accepting a dispute may be the appropriate outcome." },
  { q: "Can you guarantee a recovery?", a: "No. A dispute may be lost even with credible evidence. Response deadlines, issuer decisions and processor rules vary. The proposed service is not a substitute for meeting your existing deadlines." },
  { q: "Do I need to share my Stripe login or payment information?", a: "No. Do not send passwords, API keys, card data, customer details, order documents or dispute records through this site or ordinary introductory email. Any future case access would require a separate, authorized process." },
];

export default function Recovery() {
  return (
    <div className="uf-site uf-recovery">
      <section className="uf-page-intro">
        <div className="uf-shell">
          <p className="uf-eyebrow">Merchant chargeback recovery / In development</p>
          <h1>Disputes are part of business.<br/><em>They shouldn't consume yours.</em></h1>
          <p className="uf-lede">Unbundled Finch is developing evidence-based chargeback recovery support for online merchants. The goal is to help you review eligible disputes and prepare accurate evidence, without adding an upfront recovery fee.</p>
          <div className="uf-button-row uf-recovery-actions">
            <a href="#recovery-interest" className="uf-button uf-button-dark">Express interest <span aria-hidden="true">→</span></a>
            <a href="#recovery-process" className="uf-button">How it would work <span aria-hidden="true">↓</span></a>
          </div>
          <p className="uf-recovery-note">Service in development. Introductory conversations only; not accepting disputes or payments yet.</p>
        </div>
      </section>

      <section className="uf-section uf-section-line">
        <div className="uf-shell uf-about-grid">
          <div><p className="uf-eyebrow">Proposed pricing</p><h2 className="uf-subhead">No upfront fees.<br/><em>No recovery, no fee.</em></h2></div>
          <div className="uf-about-copy">
            <p>Our proposed model is simple: the recovery service fee would be an agreed percentage of funds actually recovered on eligible cases. If no funds are recovered, no recovery service fee would be due.</p>
            <p>We do not propose a minimum or maximum recovery amount or a required subscription. Case eligibility still applies. The percentage, what counts as a recovery, and all service terms would be agreed in writing before work begins.</p>
            <p>Payment processor fees are separate and may still apply. Recovery is not guaranteed.</p>
          </div>
        </div>
      </section>

      <section id="recovery-process" className="uf-section">
        <div className="uf-shell">
          <div className="uf-section-heading">
            <div><p className="uf-eyebrow">Proposed review workflow</p><h2>Evidence first.<br/><em>Merchant control always.</em></h2></div>
            <p>We are designing the workflow to distinguish genuine, supportable disputes from cases that should not be contested. No automatic submissions or claims of guaranteed recovery.</p>
          </div>
          <div className="uf-process-steps">
            {steps.map((step, index) => (
              <article className="uf-process-step" key={step.title}>
                <span className="uf-eyebrow">{String(index + 1).padStart(2, "0")}</span>
                <h2>{step.title}</h2><p>{step.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="uf-statement">
        <div className="uf-shell uf-statement-grid">
          <p className="uf-eyebrow">Built around accountability</p>
          <div>
            <h2>Support the facts.<br/><em>Never manufacture them.</em></h2>
            <p>Recovery Lab is an internal tool under development, tested in synthetic scenarios and an isolated payment processor sandbox. It is not a live processor integration or an autonomous dispute filing system.</p>
            <p>Our planned service would work with merchant authorization, authentic evidence and human review. Unbundled Finch is not a law firm, payment processor or issuer, and does not provide legal advice.</p>
            <Link href="/technologies" className="uf-text-link">Explore Finch Technologies <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="uf-section">
        <div className="uf-shell uf-about-grid">
          <div><p className="uf-eyebrow">Frequently asked questions</p><h2 className="uf-subhead">Before you<br/><em>get started.</em></h2></div>
          <div className="uf-recovery-faq">
            {questions.map(({q,a}) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <section id="recovery-interest" className="uf-final-cta uf-section-line">
        <div className="uf-shell uf-about-grid">
          <div><p className="uf-eyebrow">Introductions only</p><h2>Let's talk about<br/>your business.</h2></div>
          <div className="uf-about-copy">
            <p>Interested in the proposed service? Email us your public business name, website and business contact information only. No case details, customer records, payment information, passwords or attachments.</p>
            <a className="uf-button uf-button-dark" href="mailto:atticus@unbundledfinch.com?subject=Merchant%20recovery%20interest">Email Unbundled Finch <span aria-hidden="true">→</span></a>
            <p className="uf-recovery-note">This opens your email application. It does not submit a case, create an account or authorize work. <Link href="/privacy">Privacy information</Link>.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
