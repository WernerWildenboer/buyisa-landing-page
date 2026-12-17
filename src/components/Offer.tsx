import { useRef, useState, type FormEvent } from "react";
import { CONTACT } from "../config";
import { Arrow, WhatsAppIcon } from "./Icons";

const RETAILERS = ["Shoprite Checkers", "Pick n Pay", "Spar", "Woolworths", "Other"] as const;
const SALES_BANDS = ["Under R2m a month", "R2m – R10m a month", "R10m – R40m a month", "Over R40m a month"] as const;
const CHANNELS = ["Retailer portal", "Email", "EDI", "Not sure"] as const;

type FormValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  retailers: string[];
  monthlySalesBand: string;
  remittanceChannel: string;
};

type FieldName = keyof FormValues;
type Errors = Partial<Record<FieldName, string>>;

const EMPTY: FormValues = {
  name: "",
  company: "",
  email: "",
  phone: "",
  retailers: [],
  monthlySalesBand: "",
  remittanceChannel: "",
};

// Order matters: the first invalid field in this order gets focus.
const FIELD_ORDER: FieldName[] = ["name", "company", "email", "phone", "retailers", "monthlySalesBand", "remittanceChannel"];

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please add your name.";
  if (!values.company.trim()) errors.company = "Please add your company name.";
  if (!values.email.trim()) errors.email = "Please add your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "That email address doesn’t look right.";
  const digits = values.phone.replace(/\D/g, "");
  if (!digits) errors.phone = "Please add a phone or WhatsApp number.";
  else if (digits.length < 9) errors.phone = "That number looks too short.";
  if (values.retailers.length === 0) errors.retailers = "Tick at least one retailer.";
  if (!values.monthlySalesBand) errors.monthlySalesBand = "Please pick a rough range.";
  if (!values.remittanceChannel) errors.remittanceChannel = "Please pick one. “Not sure” is fine.";
  return errors;
}

const OFFER_POINTS = [
  "A free audit of your last 12 months of deductions.",
  "We only get paid when you do: 20–30% of what’s recovered.",
  "No recovery, no fee. No contract to start.",
];

export default function Offer() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const thanksRef = useRef<HTMLDivElement>(null);

  const update = <K extends FieldName>(key: K, value: FormValues[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    // After the first submit attempt, re-check as the visitor fixes things.
    if (submitted) setErrors(validate(next));
  };

  const toggleRetailer = (retailer: string) => {
    const has = values.retailers.includes(retailer);
    update("retailers", has ? values.retailers.filter((r) => r !== retailer) : [...values.retailers, retailer]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);

    const firstInvalid = FIELD_ORDER.find((key) => found[key]);
    if (firstInvalid) {
      const target = formRef.current?.querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`);
      target?.focus();
      return;
    }

    const payload = {
      ...values,
      name: values.name.trim(),
      company: values.company.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      submittedAt: new Date().toISOString(),
      source: "buyisa-landing",
    };

    // TODO(backend): POST this payload to a real endpoint (e.g. a Cloudflare Worker at /api/audit-request
    // that stores it and emails the team). Until then it is only logged in the browser console.
    console.log("Buyisa audit request", payload);

    setSent(true);
    requestAnimationFrame(() => thanksRef.current?.focus());
  };

  const describedBy = (key: FieldName, extra?: string) =>
    [errors[key] ? `err-${key}` : "", extra ?? ""].filter(Boolean).join(" ") || undefined;

  const fieldError = (key: FieldName) =>
    errors[key] ? (
      <p className="form-error" id={`err-${key}`}>
        {errors[key]}
      </p>
    ) : null;

  const textField = (key: "name" | "company" | "email" | "phone", label: string, type: string, autoComplete: string) => (
    <div className="audit-form__field">
      <label htmlFor={`f-${key}`}>
        {label} <span className="audit-form__req" aria-hidden="true">*</span>
      </label>
      <input
        id={`f-${key}`}
        data-field={key}
        name={key}
        type={type}
        autoComplete={autoComplete}
        inputMode={key === "phone" ? "tel" : undefined}
        required
        aria-required="true"
        aria-invalid={errors[key] ? true : undefined}
        aria-describedby={describedBy(key)}
        value={values[key]}
        onChange={(event) => update(key, event.target.value)}
      />
      {fieldError(key)}
    </div>
  );

  return (
    <section className="offer section" id="offer" aria-labelledby="offer-title">
      <div className="shell offer__grid">
        <div className="offer__copy reveal">
          <p className="eyebrow">
            <span className="eyebrow__dot" /> The offer
          </p>
          <h2 id="offer-title">
            Bring us <em>last year’s remittances.</em>
          </h2>
          <ul className="offer__points">
            {OFFER_POINTS.map((point) => (
              <li key={point}>
                <span className="offer__tick" aria-hidden="true">
                  ✓
                </span>
                {point}
              </li>
            ))}
          </ul>
          <p className="offer__control">
            The audit is between you and Buyisa. Nothing goes to any retailer unless you decide it should.
          </p>

          <div className="offer__channels">
            <p className="offer__channels-title">Rather talk first?</p>
            <div className="offer__channel-links">
              <a className="button button--outline" href={CONTACT.whatsappUrl} target="_blank" rel="noopener">
                <WhatsAppIcon />
                WhatsApp us
              </a>
              <a className="button button--outline" href={CONTACT.bookingUrl}>
                Book a 15-minute chat
              </a>
            </div>
            <p className="offer__email">
              Or email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </p>
          </div>
        </div>

        <div className="audit-card reveal" id="contact">
          {sent ? (
            <div className="audit-thanks" ref={thanksRef} tabIndex={-1} role="status">
              <span className="audit-thanks__tick" aria-hidden="true">
                ✓
              </span>
              <h3>Thanks, {values.name.trim().split(/\s+/)[0]}. We’ve got it.</h3>
              <p>
                We’ll be in touch to set up a free deduction audit for {values.company.trim()}, and tell you exactly
                which documents to send.
              </p>
              <p className="audit-thanks__small">
                Nothing goes to any retailer. In a hurry?{" "}
                <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener">
                  WhatsApp us
                </a>
                .
              </p>
            </div>
          ) : (
            <>
              <p className="ui-kicker">Free 12-month audit</p>
              <h3>Ask for your free audit</h3>
              <form className="audit-form" ref={formRef} onSubmit={handleSubmit} noValidate>
                <div className="audit-form__pair">
                  {textField("name", "Name", "text", "name")}
                  {textField("company", "Company", "text", "organization")}
                </div>
                <div className="audit-form__pair">
                  {textField("email", "Email", "email", "email")}
                  {textField("phone", "Phone / WhatsApp", "tel", "tel")}
                </div>

                <fieldset
                  className="audit-form__field audit-form__retailers"
                  aria-describedby={describedBy("retailers")}
                  aria-invalid={errors.retailers ? true : undefined}
                >
                  <legend>
                    Retailers you supply <span className="audit-form__req" aria-hidden="true">*</span>
                  </legend>
                  <div className="audit-form__checks">
                    {RETAILERS.map((retailer, index) => (
                      <label key={retailer} className="check">
                        <input
                          type="checkbox"
                          name="retailers"
                          value={retailer}
                          data-field={index === 0 ? "retailers" : undefined}
                          checked={values.retailers.includes(retailer)}
                          onChange={() => toggleRetailer(retailer)}
                        />
                        <span>{retailer}</span>
                      </label>
                    ))}
                  </div>
                  {fieldError("retailers")}
                </fieldset>

                <div className="audit-form__pair">
                  <div className="audit-form__field">
                    <label htmlFor="f-sales">
                      Rough monthly sales to retailers <span className="audit-form__req" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="f-sales"
                      data-field="monthlySalesBand"
                      name="monthlySalesBand"
                      required
                      aria-required="true"
                      aria-invalid={errors.monthlySalesBand ? true : undefined}
                      aria-describedby={describedBy("monthlySalesBand")}
                      value={values.monthlySalesBand}
                      onChange={(event) => update("monthlySalesBand", event.target.value)}
                    >
                      <option value="" disabled>
                        Choose a range
                      </option>
                      {SALES_BANDS.map((band) => (
                        <option key={band} value={band}>
                          {band}
                        </option>
                      ))}
                    </select>
                    {fieldError("monthlySalesBand")}
                  </div>
                  <div className="audit-form__field">
                    <label htmlFor="f-channel">
                      How remittances reach you <span className="audit-form__req" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="f-channel"
                      data-field="remittanceChannel"
                      name="remittanceChannel"
                      required
                      aria-required="true"
                      aria-invalid={errors.remittanceChannel ? true : undefined}
                      aria-describedby={describedBy("remittanceChannel")}
                      value={values.remittanceChannel}
                      onChange={(event) => update("remittanceChannel", event.target.value)}
                    >
                      <option value="" disabled>
                        Choose one
                      </option>
                      {CHANNELS.map((channel) => (
                        <option key={channel} value={channel}>
                          {channel}
                        </option>
                      ))}
                    </select>
                    {fieldError("remittanceChannel")}
                  </div>
                </div>

                <button className="button button--gold audit-form__submit" type="submit">
                  Get my free audit <Arrow />
                </button>
                <p className="audit-form__note">
                  All fields are required. We use your details only to set up the audit, in line with POPIA.{" "}
                  <a href={CONTACT.privacyUrl}>Privacy notice</a>
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
