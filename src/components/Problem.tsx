const DEDUCTIONS = [
  {
    label: "Short delivery",
    amount: "−R6,200",
    why: "The signed POD is in a box at the depot. Finding it takes an afternoon.",
  },
  {
    label: "Promo claim",
    amount: "−R14,800",
    why: "The promo ended two weeks earlier. Nobody has the agreement to hand.",
  },
  {
    label: "Damages",
    amount: "−R3,100",
    why: "Too small to chase. And there are forty of these a month.",
  },
  {
    label: "Price difference",
    amount: "−R9,450",
    why: "By the time someone notices, the dispute window has closed.",
  },
  {
    label: "Duplicate deduction",
    amount: "−R11,700",
    why: "The same short delivery, taken twice. Three weeks apart, on two remittances, so nobody spots it.",
  },
  {
    label: "Settlement discount",
    amount: "−R4,960",
    why: "Taken on a payment that arrived 12 days late. Nobody checks the dates.",
  },
];

export default function Problem() {
  return (
    <section className="problem section section--cream" id="problem" aria-labelledby="problem-title">
      <div className="shell">
        <div className="section-head reveal">
          <p className="eyebrow">
            <span className="eyebrow__dot eyebrow__dot--coral" /> The problem
          </p>
          <h2 id="problem-title">
            Retailers deduct. <em>Nobody checks.</em>
          </h2>
        </div>

        <ul className="deduction-cards reveal">
          {DEDUCTIONS.map((item) => (
            <li className="deduction-card" key={item.label}>
              <p className="deduction-card__line">
                <span className="deduction-card__label">{item.label}</span>
                <span className="deduction-card__amount">{item.amount}</span>
              </p>
              <p className="deduction-card__why">{item.why}</p>
            </li>
          ))}
        </ul>

        <div className="problem__foot reveal">
          <p className="problem__closing">Each one is small. Nobody adds them up for the year.</p>
          <p className="demo-label">Amounts are illustrative</p>
        </div>
      </div>
    </section>
  );
}
