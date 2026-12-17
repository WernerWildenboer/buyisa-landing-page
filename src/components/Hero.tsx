import { useEffect, useRef } from "react";
import { CONTACT } from "../config";
import { Arrow, WhatsAppIcon } from "./Icons";

/**
 * Hero flow: a deduction comes in, Buyisa checks the paperwork, you decide.
 * Same markup, class names and timeline as reference/buyisa-hero-flow.html. The script toggles classes
 * directly on the DOM; this component never re-renders, so React doesn't overwrite them.
 */
function HeroFlow() {
  const rootRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const steps = [...root.querySelectorAll<HTMLElement>(".bz-step")];
    const rows = [...root.querySelectorAll<HTMLElement>(".bz-row")];
    const verdict = root.querySelector<HTMLElement>(".bz-verdict")!;
    const decide = root.querySelector<HTMLElement>(".bz-decide")!;
    const addBtn = root.querySelector<HTMLElement>(".bz-btn.primary")!;
    const buttons = [...root.querySelectorAll<HTMLButtonElement>(".bz-btn")];
    const done = doneRef.current!;
    const ADDED = "✓ Added by Sipho · Nothing goes to the retailer until you send it.";
    const LET_GO = "Let go by Sipho · Nothing sent, nothing lost.";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));

    function reset() {
      timers.forEach(clearTimeout);
      timers = [];
      steps.forEach((s) => s.classList.remove("on", "done"));
      rows.forEach((r) => r.classList.remove("ok"));
      verdict.classList.remove("show");
      decide.classList.remove("decided");
      addBtn.classList.remove("pressed");
      done.textContent = ADDED;
    }
    function finalState() {
      steps.forEach((s) => s.classList.add("on", "done"));
      rows.forEach((r) => r.classList.add("ok"));
      verdict.classList.add("show");
      decide.classList.add("decided");
    }
    function play() {
      reset();
      at(300, () => steps[0].classList.add("on"));
      at(1500, () => {
        steps[0].classList.add("done");
        steps[1].classList.add("on");
      });
      at(2200, () => rows[0].classList.add("ok"));
      at(2900, () => rows[1].classList.add("ok"));
      at(3600, () => rows[2].classList.add("ok"));
      at(4200, () => verdict.classList.add("show"));
      at(5000, () => {
        steps[1].classList.add("done");
        steps[2].classList.add("on");
      });
      at(6800, () => addBtn.classList.add("pressed"));
      at(7200, () => decide.classList.add("decided"));
      at(11500, play); // loop
    }

    // Clicking a button ends the demo in its final state, showing the choice that was made.
    const onClick = (event: Event) => {
      const letGo = !(event.currentTarget as HTMLElement).classList.contains("primary");
      reset();
      finalState();
      done.textContent = letGo ? LET_GO : ADDED;
    };
    buttons.forEach((b) => b.addEventListener("click", onClick));

    let observer: IntersectionObserver | undefined;
    if (reduce || !("IntersectionObserver" in window)) {
      finalState();
    } else {
      // Start the loop the first time the card is on screen, so the first pass isn't missed.
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          observer?.disconnect();
          play();
        },
        { threshold: 0.3 },
      );
      observer.observe(root);
    }

    return () => {
      observer?.disconnect();
      timers.forEach(clearTimeout);
      buttons.forEach((b) => b.removeEventListener("click", onClick));
    };
  }, []);

  return (
    <div
      className="bz-flow"
      id="bzFlow"
      ref={rootRef}
      role="group"
      aria-label="Illustrative example: Buyisa checks a short-delivery deduction"
    >
      <div className="bz-top">
        <div className="bz-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="bz-title">Buyisa · Deduction check</div>
        <div className="bz-tag">ILLUSTRATIVE</div>
      </div>

      <div className="bz-body">
        {/* 01 */}
        <div className="bz-step" data-step="1">
          <div className="bz-rail" aria-hidden="true">
            <div className="bz-num">01</div>
            <div className="bz-wire" />
          </div>
          <div>
            <div className="bz-label">Deduction comes in</div>
            <div className="bz-content">
              <div className="bz-remit">
                <span className="bz-chip">Remittance advice</span>
                <span className="bz-meta">DC North · 12 Dec</span>
                <div>
                  <h4>Short delivery</h4>
                  <small>Invoice #20931 · 40 cases short</small>
                </div>
                <div className="bz-amt">−R18,400</div>
              </div>
            </div>
          </div>
        </div>

        {/* 02 */}
        <div className="bz-step" data-step="2">
          <div className="bz-rail" aria-hidden="true">
            <div className="bz-num">02</div>
            <div className="bz-wire" />
          </div>
          <div>
            <div className="bz-label">Buyisa checks the paperwork</div>
            <div className="bz-content">
              <div className="bz-checks">
                <div className="bz-row">
                  <div className="bz-tick" aria-hidden="true">✓</div>
                  <span className="bz-src">Invoice</span>
                  <span>#20931 · 240 cases · R110,400</span>
                </div>
                <div className="bz-row">
                  <div className="bz-tick" aria-hidden="true">✓</div>
                  <span className="bz-src">Signed POD</span>
                  <span>240 cases received, signed 3 Dec</span>
                </div>
                <div className="bz-row">
                  <div className="bz-tick" aria-hidden="true">✓</div>
                  <span className="bz-src">Trading terms</span>
                  <span>Dispute window: 21 days left</span>
                </div>
              </div>
              <div className="bz-verdict">Delivered in full. This deduction doesn’t hold up.</div>
            </div>
          </div>
        </div>

        {/* 03 */}
        <div className="bz-step" data-step="3">
          <div className="bz-rail" aria-hidden="true">
            <div className="bz-num">03</div>
          </div>
          <div>
            <div className="bz-label">You decide</div>
            <div className="bz-content">
              <div className="bz-decide">
                <div className="bz-decide-head">
                  <span className="bz-pill">Recoverable: R18,400</span>
                  <span className="bz-who">Sipho (Finance)</span>
                </div>
                <div className="bz-q">Add to your claim pack?</div>
                <div className="bz-why">Evidence attached: invoice and signed POD.</div>
                <div className="bz-btns">
                  <button className="bz-btn primary" type="button">
                    Add to claim
                  </button>
                  <button className="bz-btn" type="button">
                    Let it go
                  </button>
                </div>
                <div className="bz-done" ref={doneRef} aria-live="polite">
                  ✓ Added by Sipho · Nothing goes to the retailer until you send it.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero section" id="top">
      <div className="shell hero__grid">
        <div className="hero__content reveal">
          <p className="eyebrow">
            <span className="eyebrow__dot" /> For suppliers to Shoprite, Pick n Pay, Spar and Woolworths
          </p>
          <h1>
            Get back what retailers take. <em>Without the fight.</em>
          </h1>
          <p className="hero__lede">
            Buyisa checks every deduction on your remittances against your invoices, delivery notes and promo
            agreements. It shows you which ones are wrong and helps you claim them back.
          </p>
          <div className="hero__actions">
            <a className="button button--gold" href="#contact">
              Get your free 12-month audit <Arrow />
            </a>
            <a className="button button--outline" href={CONTACT.whatsappUrl} target="_blank" rel="noopener">
              <WhatsAppIcon />
              WhatsApp us
            </a>
            <a className="text-link" href="#how-it-works">
              See how it works <Arrow />
            </a>
          </div>
          <p className="hero__note">
            Works from the remittance advices, PODs and promo agreements you already export. Nothing to install. No
            portal passwords.
          </p>
        </div>

        <figure className="hero__visual reveal">
          <HeroFlow />
        </figure>
      </div>
    </section>
  );
}
