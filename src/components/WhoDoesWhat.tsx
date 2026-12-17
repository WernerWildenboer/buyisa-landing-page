import { Arrow } from "./Icons";

const BUYISA_DOES = [
  "Reading your remittances",
  "Matching every deduction to its paperwork",
  "Flagging the wrong ones",
  "Building the evidence pack",
  "Preparing the claim in each retailer’s format",
  "Tracking it until it’s paid back",
];

const YOU_DECIDE = [
  "Which deductions to dispute",
  "Which ones to let go",
  "Anything that touches your buyer relationship",
  "Anything uncertain",
];

export default function WhoDoesWhat() {
  return (
    <section className="charge section section--ink" id="in-control" aria-labelledby="control-title">
      <div className="shell">
        <div className="section-head reveal">
          <p className="eyebrow eyebrow--gold">
            <span className="eyebrow__dot" /> You stay in control
          </p>
          <h2 id="control-title">
            Buyisa does the digging. <em>You decide what to claim.</em>
          </h2>
        </div>

        <div className="charge__grid reveal">
          <div className="control-list">
            <h3 className="control-list__title">Buyisa handles</h3>
            <ul>
              {BUYISA_DOES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="control-list control-list--decide">
            <h3 className="control-list__title">You decide</h3>
            <ul>
              {YOU_DECIDE.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="charge__callout reveal">
          <p>
            Buyisa never contacts your buyer without your approval. The audit report is useful even if you never
            dispute a thing.
          </p>
          <a className="text-link text-link--light" href="#contact">
            Get your free audit <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
