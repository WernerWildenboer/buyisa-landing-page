import { useId, useState, type ReactNode } from "react";
import { CONTACT } from "../config";

const FAQS: { q: string; a: ReactNode }[] = [
  {
    q: "Will my buyer find out?",
    a: "Only about the claims you choose to file. The audit itself is between you and Buyisa.",
  },
  {
    q: "What documents do you need?",
    a: "Remittance advices for the last 12 months, plus whatever PODs, GRVs and promo agreements you have. We’ll tell you what’s missing.",
  },
  {
    q: "Do you need our retailer portal login?",
    a: "No. The exports you already download are enough. If you’d rather give us portal access to save yourself the downloads, we can work that way too.",
  },
  {
    q: "What if a POD is lost?",
    a: "We flag the deduction and tell you what other evidence could support it. Some can’t be recovered, and we’ll say so.",
  },
  {
    q: "How long until we see money?",
    a: "The audit takes a few weeks. After that, it depends on each retailer’s claims process.",
  },
  {
    q: "What does it cost if you find nothing?",
    a: "Nothing.",
  },
  {
    q: "Is our data safe?",
    a: (
      <>
        Your documents are used only for your audit, under a confidentiality agreement, and handled in line with
        POPIA. We keep them for 12 months after the audit, then delete them. Want them gone sooner? Ask, and we’ll
        delete them. See our{" "}
        <a className="inline-link" href={CONTACT.privacyUrl}>
          privacy notice
        </a>
        .
      </>
    ),
  },
];

function FaqItem({ q, a }: { q: string; a: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const buttonId = `${id}-q`;
  const panelId = `${id}-a`;

  return (
    <div className={`faq-item${open ? " is-open" : ""}`}>
      <h3 className="faq-item__heading">
        <button
          id={buttonId}
          type="button"
          className="faq-item__button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          {q}
          <span className="faq-item__icon" aria-hidden="true" />
        </button>
      </h3>
      <div id={panelId} className="faq-item__panel" role="region" aria-labelledby={buttonId} hidden={!open}>
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function Faq() {
  return (
    <section className="faq section section--cream" id="faq" aria-labelledby="faq-title">
      <div className="shell faq__inner">
        <div className="section-head reveal">
          <p className="eyebrow">
            <span className="eyebrow__dot" /> FAQ
          </p>
          <h2 id="faq-title">
            Questions suppliers <em>ask first.</em>
          </h2>
        </div>
        <div className="faq__list reveal">
          {FAQS.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
