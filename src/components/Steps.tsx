const STEPS = [
  {
    title: "Send us your remittances",
    body: "Twelve months of remittance advices, plus whatever PODs and promo agreements you have.",
  },
  {
    title: "Buyisa checks every deduction",
    body: "Each one is matched to its invoice, delivery note and agreement.",
  },
  {
    title: "You choose what to claim",
    body: "You see the total and the evidence. Nothing gets disputed without your OK.",
  },
];

export default function Steps() {
  return (
    <section className="steps-strip section" id="how-it-works" aria-labelledby="how-title">
      <div className="shell">
        <div className="section-head reveal">
          <p className="eyebrow">
            <span className="eyebrow__dot" /> How it works
          </p>
          <h2 id="how-title">
            Three steps. <em>You hold the last one.</em>
          </h2>
        </div>
        <ol className="steps reveal">
          {STEPS.map((step, index) => (
            <li className="step" key={step.title}>
              <span className="step__num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
