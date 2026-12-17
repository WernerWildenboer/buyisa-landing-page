import { useId, useState, type CSSProperties } from "react";
import { formatDigits, formatPercent, formatRand, parseDigits } from "../lib/format";
import { Arrow } from "./Icons";

const FEE_RATE = 0.25;
/** Fixed assumption: not every wrong deduction comes back (lost PODs, closed dispute windows). */
const RECOVERY_RATE = 0.5;

type FieldSpec = {
  label: string;
  hint?: string;
  prefix?: string;
  unit?: string;
  /** Limits for typed values. */
  min: number;
  max: number;
  /** The slider covers a narrower, typical range; typed values beyond it pin the slider to its end. */
  range: { min: number; max: number; step: number };
  parse: (text: string) => number;
  format: (value: number) => string;
  inputMode: "numeric" | "decimal";
  width: string;
};

const parsePercent = (text: string) => {
  const cleaned = text.replace(",", ".").replace(/[^\d.]/g, "");
  return cleaned ? Number(cleaned) : Number.NaN;
};
const formatPercentInput = (value: number) => (Number.isInteger(value) ? String(value) : value.toFixed(1));

const FIELDS = {
  sales: {
    label: "Monthly sales to retailers",
    prefix: "R",
    min: 100_000,
    max: 100_000_000,
    range: { min: 500_000, max: 40_000_000, step: 100_000 },
    parse: parseDigits,
    format: formatDigits,
    inputMode: "numeric",
    width: "11ch",
  },
  deductionPct: {
    label: "Deductions as % of sales",
    unit: "%",
    min: 0.1,
    max: 30,
    range: { min: 0.5, max: 12, step: 0.5 },
    parse: parsePercent,
    format: formatPercentInput,
    inputMode: "decimal",
    width: "4ch",
  },
  wrongPct: {
    label: "Share you think is wrong",
    hint: "Your guess. The free audit replaces it with a real number.",
    unit: "%",
    min: 1,
    max: 100,
    range: { min: 5, max: 60, step: 5 },
    parse: parsePercent,
    format: formatPercentInput,
    inputMode: "decimal",
    width: "4ch",
  },
} satisfies Record<string, FieldSpec>;

type Key = keyof typeof FIELDS;
type Values = Record<Key, number>;

const DEFAULTS: Values = { sales: 2_500_000, deductionPct: 2, wrongPct: 10 };

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

function CalcField({
  spec,
  value,
  onChange,
}: {
  spec: FieldSpec;
  value: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  // While typing, keep the raw text so the cursor doesn't jump; reformat on blur.
  const [draft, setDraft] = useState<string | null>(null);
  const { range } = spec;
  const fill = ((clamp(value, range.min, range.max) - range.min) / (range.max - range.min)) * 100;

  return (
    <div className="calc-field">
      <div className="calc-field__row">
        <label htmlFor={id}>{spec.label}</label>
        <div className="calc-num">
          {spec.prefix && (
            <span className="calc-num__pre" aria-hidden="true">
              {spec.prefix}
            </span>
          )}
          <input
            id={id}
            type="text"
            inputMode={spec.inputMode}
            autoComplete="off"
            style={{ width: spec.width }}
            value={draft ?? spec.format(value)}
            aria-describedby={spec.hint ? hintId : undefined}
            onChange={(event) => {
              const text = event.target.value;
              setDraft(text);
              const parsed = spec.parse(text);
              if (Number.isFinite(parsed) && parsed >= spec.min && parsed <= spec.max) onChange(parsed);
            }}
            onBlur={() => {
              if (draft !== null) {
                const parsed = spec.parse(draft);
                if (Number.isFinite(parsed)) onChange(clamp(parsed, spec.min, spec.max));
              }
              setDraft(null);
            }}
          />
          {spec.unit && (
            <span className="calc-num__unit" aria-hidden="true">
              {spec.unit}
            </span>
          )}
        </div>
      </div>
      <input
        type="range"
        min={range.min}
        max={range.max}
        step={range.step}
        value={clamp(value, range.min, range.max)}
        style={{ "--fill": `${fill}%` } as CSSProperties}
        aria-label={spec.label}
        aria-valuetext={spec.prefix ? formatRand(value) : formatPercent(value)}
        onChange={(event) => {
          setDraft(null);
          onChange(Number(event.target.value));
        }}
      />
      {spec.hint && (
        <p className="calc-field__hint" id={hintId}>
          {spec.hint}
        </p>
      )}
    </div>
  );
}

export default function Calculator() {
  const [values, setValues] = useState<Values>(DEFAULTS);
  const set = (key: Key) => (value: number) => setValues((current) => ({ ...current, [key]: value }));

  const annualSales = values.sales * 12;
  const totalDeductions = annualSales * (values.deductionPct / 100);
  const wrongDeductions = totalDeductions * (values.wrongPct / 100);
  const recovered = wrongDeductions * RECOVERY_RATE;
  const fee = recovered * FEE_RATE;
  const youKeep = recovered - fee;

  return (
    <section className="calc section section--cream" id="calculator" aria-labelledby="calc-title">
      <div className="shell calc__head reveal">
        <p className="eyebrow">
          <span className="eyebrow__dot" /> Your numbers
        </p>
        <h2 id="calc-title">
          Let’s do <em>the maths.</em>
        </h2>
        <p className="section-intro">How much could be sitting in your deductions?</p>
      </div>

      <div className="shell calc__panel reveal">
        <div className="calc__inputs">
          <p className="calc__panel-title">Your numbers</p>
          {(Object.keys(FIELDS) as Key[]).map((key) => (
            <CalcField key={key} spec={FIELDS[key]} value={values[key]} onChange={set(key)} />
          ))}
        </div>

        <div className="calc__results">
          <p className="calc__panel-title calc__panel-title--gain">Likely recovered</p>
          <div className="calc-hero" aria-live="polite" aria-atomic="true">
            <strong>{formatRand(recovered)}</strong>
            <span className="calc-hero__unit">a year, back in your account</span>
          </div>

          <dl className="calc-lines">
            <div>
              <dt>Total deductions a year</dt>
              <dd>{formatRand(totalDeductions)}</dd>
            </div>
            <div>
              <dt>Wrong deductions</dt>
              <dd>{formatRand(wrongDeductions)}</dd>
            </div>
            <div>
              <dt>Likely recovered at 50%</dt>
              <dd>{formatRand(recovered)}</dd>
            </div>
            <div>
              <dt>Buyisa’s fee, 25% of what’s recovered</dt>
              <dd>{formatRand(fee)}</dd>
            </div>
            <div className="calc-lines__keep">
              <dt>What you keep</dt>
              <dd>{formatRand(youKeep)}</dd>
            </div>
          </dl>

          <details className="calc-math">
            <summary>Show the maths</summary>
            <ol>
              <li>
                {formatRand(values.sales)} a month × 12 = {formatRand(annualSales)} a year
                <span>Monthly sales × 12: annual sales</span>
              </li>
              <li>
                {formatRand(annualSales)} × {formatPercent(values.deductionPct)} = {formatRand(totalDeductions)}
                <span>Annual sales × deductions %: total deductions a year</span>
              </li>
              <li>
                {formatRand(totalDeductions)} × {formatPercent(values.wrongPct)} = {formatRand(wrongDeductions)}
                <span>× the share you think is wrong: wrong deductions</span>
              </li>
              <li>
                {formatRand(wrongDeductions)} × 50% = {formatRand(recovered)}
                <span>
                  × 50% recovery rate (fixed assumption): not every wrong deduction comes back, for example when a
                  POD is lost or the dispute window has closed
                </span>
              </li>
              <li>
                {formatRand(recovered)} × 25% = {formatRand(fee)}
                <span>Buyisa’s fee, charged only on what’s recovered</span>
              </li>
              <li>
                {formatRand(recovered)} − {formatRand(fee)} = {formatRand(youKeep)}
                <span>What you keep</span>
              </li>
            </ol>
          </details>
        </div>
      </div>

      <div className="shell calc__foot reveal">
        <p className="calc__fine">
          Illustrative only. We only charge on money actually recovered. Find nothing, pay nothing.
        </p>
        <a className="calc__cta" href="#contact">
          <span>
            <strong>Swap the guesswork for real numbers.</strong> Get your free 12-month audit.
          </span>
          <span className="calc__cta-arrow">
            <Arrow down />
          </span>
        </a>
      </div>
    </section>
  );
}
