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
    const ADDED = "✓ Added to your claim pack. Nothing is sent until you approve.";
    const LET_GO = "Let go. Nothing is sent.";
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
      at(3700, () => verdict.classList.add("show"));
      at(4700, () => {
        steps[1].classList.add("done");
        steps[2].classList.add("on");
      });
      at(6400, () => addBtn.classList.add("pressed"));
      at(6800, () => decide.classList.add("decided"));
      at(11000, play); // loop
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
            <div className="bz-label">Retailer deducted</div>
            <div className="bz-content">
              <div className="bz-remit">
                <div>
                  <h4>Short delivery</h4>
                  <small>Invoice #20931</small>
                </div>
                <div className="bz-amt">−R18,400</div>
                <p className="bz-claim">Retailer says: 40 of 240 cases missing</p>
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
            <div className="bz-label">Buyisa checks your paperwork</div>
            <div className="bz-content">
              <div className="bz-checks">
                <div className="bz-row">
                  <div className="bz-tick" aria-hidden="true">✓</div>
                  <span className="bz-src">Signed POD</span>
                  <span>All 240 cases received</span>
                </div>
                <div className="bz-row">
                  <div className="bz-tick" aria-hidden="true">✓</div>
                  <span className="bz-src">Deadline</span>
                  <span>21 days left to dispute</span>
                </div>
              </div>
              <div className="bz-verdict">Your POD proves full delivery. This deduction is wrong.</div>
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
                </div>
                <div className="bz-btns">
                  <button className="bz-btn primary" type="button">
                    Add to claim pack
                  </button>
                  <button className="bz-btn" type="button">
                    Let it go
                  </button>
                </div>
                <div className="bz-done" ref={doneRef} aria-live="polite">
                  ✓ Added to your claim pack. Nothing is sent until you approve.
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
          {/* One sentence per line: the break always falls after "take." */}
          <h1>
            <span>Get back what retailers take.</span> <em>Without the fight.</em>
          </h1>
          <p className="hero__lede">
            Some retailer deductions are wrong. Buyisa finds them in your paperwork and helps you claim the money back.
          </p>
          <div className="hero__actions">
            <a className="button button--gold" href="#contact">
              Get your free audit <Arrow />
            </a>
            <a className="button button--outline" href={CONTACT.whatsappUrl} target="_blank" rel="noopener">
              <WhatsAppIcon />
              WhatsApp us
            </a>
          </div>
          <p className="hero__terms">Free audit of your last 12 months. You only pay if we recover money.</p>
          <p className="hero__note">
            Works from the remittances, PODs and promo agreements you already export. No portal passwords.
          </p>
        </div>

        <figure className="hero__visual reveal">
          <HeroFlow />
        </figure>
      </div>
    </section>
  );
}
