"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import type { ContactFormErrors, ContactFormValues } from "@/types";
import {
  buildWhatsappMessage,
  EMPTY,
  firstStepWithError,
  LAST_STEP,
  STEP_FIELDS,
  toPhoneDigits,
  validate,
} from "./formLogic";
import { ArrowRight, WhatsappGlyph } from "./icons";

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";

type GoogleTokenClient = {
  requestAccessToken: (o?: { prompt?: string }) => void;
};
declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (cfg: {
            client_id: string;
            scope: string;
            prompt?: string;
            callback: (r: { access_token?: string; error?: string }) => void;
          }) => GoogleTokenClient;
        };
      };
    };
  }
}

/* Figma: "Question 1 / 2 / 3" headings */
const TITLES: ReactNode[] = [
  <>
    Every Great Idea Starts
    <br />
    With You.
  </>,
  "What are you looking to build?",
  "Let’s Talk About Your Vision",
];

/* label above, underline below (Figma "Full Name" / "Mobile Number" / "Email ID") */
function Field({
  id,
  label,
  error,
  area,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  area?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`cf-field${error ? " has-error" : ""}`}>
      <label className="cf-field__label" htmlFor={id}>
        {label}
      </label>
      <div className={`cf-field__line${area ? " cf-field__line--area" : ""}`}>
        {children}
      </div>
      {error ? (
        <p className="cf-field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface ContactFormProps {
  services: string[];
  thanks: string;
  thanksButton: string;
  thanksImage: string;
  thanksImageBlink: string;
  whatsappUrl: string;
}

export default function ContactForm({
  services,
  thanks,
  thanksButton,
  thanksImage,
  thanksImageBlink,
  whatsappUrl,
}: ContactFormProps) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [waNotice, setWaNotice] = useState("");

  /* verified Google email: the box is read-only, only the Google chooser fills it */
  const [googleToken, setGoogleToken] = useState("");
  const tokenClient = useRef<GoogleTokenClient | null>(null);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;
    const init = () => {
      tokenClient.current = window.google!.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: "openid email",
        prompt: "select_account", // always show the account list = "switch"
        callback: async (resp) => {
          if (!resp.access_token) return;
          try {
            const r = await fetch(
              "https://www.googleapis.com/oauth2/v3/userinfo",
              { headers: { Authorization: `Bearer ${resp.access_token}` } },
            );
            const u = await r.json();
            if (u?.email) {
              setValues((v) => ({ ...v, email: u.email }));
              setGoogleToken(resp.access_token!);
              setErrors((e) => ({ ...e, email: undefined }));
            }
          } catch {
            setErrors((e) => ({
              ...e,
              email: "Could not read your Google account. Please try again.",
            }));
          }
        },
      });
    };
    if (window.google?.accounts) {
      init();
      return;
    }
    const s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client";
    s.async = true;
    s.defer = true;
    s.onload = init;
    document.head.appendChild(s);
  }, []);

  function pickEmail() {
    if (!tokenClient.current) {
      setErrors((e) => ({
        ...e,
        email: "Google sign-in could not load. Please refresh and try again.",
      }));
      return;
    }
    tokenClient.current.requestAccessToken({ prompt: "select_account" });
  }

  /* move keyboard / screen-reader focus to the new question after Next / Back */
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) titleRefs.current[step]?.focus();
  }, [step]);

  const set =
    (key: keyof ContactFormValues) =>
    (ev: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value =
        key === "phone" ? toPhoneDigits(ev.target.value) : ev.target.value;
      setValues((v) => ({ ...v, [key]: value }));
      if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
      if (waNotice) setWaNotice("");
    };

  function goTo(next: number) {
    moved.current = true;
    setStep(next);
  }

  /* validate only the fields of the current step, then go on */
  function next() {
    const found = validate(values);
    const own: ContactFormErrors = {};
    STEP_FIELDS[step].forEach((k) => {
      if (found[k]) own[k] = found[k];
    });
    setErrors(own);
    if (Object.keys(own).length === 0) goTo(Math.min(step + 1, LAST_STEP));
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === "sending") return;

    // Enter on step 1 / 2 behaves like "Next"
    if (step < LAST_STEP) {
      next();
      return;
    }

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      goTo(firstStepWithError(found));
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, googleToken }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => null);
        if (j?.error === "email_unverified") {
          // token expired (about 1 hour) or invalid: ask to pick the account again
          setValues((v) => ({ ...v, email: "" }));
          setGoogleToken("");
          setErrors({ email: "Please select your Google account again." });
          setStatus("idle");
          goTo(0);
          return;
        }
        throw new Error("Request failed");
      }
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function sendViaWhatsapp() {
    const found = validate(values); // name, mobile, service are required
    setErrors(found);

    if (Object.keys(found).length) {
      const empty =
        !values.name.trim() && !values.phone.trim() && !values.service;
      setWaNotice(
        empty
          ? "Please enter your details in the form to send via WhatsApp."
          : "Please fill in the highlighted details to send via WhatsApp.",
      );
      goTo(firstStepWithError(found));
      return;
    }

    setWaNotice("");
    const url = `${whatsappUrl}?text=${encodeURIComponent(buildWhatsappMessage(values))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function reset() {
    setValues(EMPTY);
    setErrors({});
    setWaNotice("");
    setGoogleToken("");
    setStatus("idle");
    moved.current = false;
    setStep(0);
  }

  /* ---------- thank-you screen ---------- */
  if (status === "success") {
    return (
      <div className="cf">
        <div className="cf__stack">
          <div className="cf__card cf__card--done" role="status">
            <div className="ct-done">
              <div className="ct-done__cat" aria-hidden="true">
                <img
                  className="ct-done__img ct-done__img--open"
                  src={thanksImage}
                  alt=""
                  width={150}
                  height={144}
                />
                <img
                  className="ct-done__img ct-done__img--blink"
                  src={thanksImageBlink}
                  alt=""
                  width={150}
                  height={144}
                />
              </div>
              <p className="ct-done__text">
                {thanks}
                <span className="ct-done__sub">for choosing us</span>
              </p>
            </div>
            <div className="cf-actions cf-actions--center">
              <button
                type="button"
                className="cf-key cf-key--dark"
                onClick={reset}
              >
                <span className="cf-key__plate cf-key__plate--face">
                  {thanksButton}
                </span>
                <span className="cf-key__grooves" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- the 3-step form ----------
     3 cards stacked like the About photos: the card of the current step is in
     front, the others sit behind it. Next / Back "shuffles" the stack. */
  const renderStep = (i: number) => {
    if (i === 0) {
      return (
        <div className="cf-fields">
          <Field id="cf-name" label="Full Name" error={errors.name}>
            <input
              id="cf-name"
              className="cf-field__control"
              type="text"
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={set("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "cf-name-error" : undefined}
            />
          </Field>

          <Field id="cf-phone" label="Mobile Number" error={errors.phone}>
            <input
              id="cf-phone"
              className="cf-field__control"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              pattern="[0-9]{10}"
              name="phone"
              autoComplete="tel"
              value={values.phone}
              onChange={set("phone")}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "cf-phone-error" : undefined}
            />
          </Field>

          <Field id="cf-email" label="Email ID" error={errors.email}>
            <div className="cf-email">
              <input
                id="cf-email"
                className="cf-field__control"
                type="email"
                name="email"
                autoComplete="off"
                readOnly
                placeholder="Choose your Google account"
                value={values.email}
                onClick={pickEmail}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "cf-email-error" : undefined}
              />
              <button
                type="button"
                className="cf-email__btn"
                onClick={pickEmail}
              >
                {values.email ? "Switch" : "Select"}
              </button>
            </div>
          </Field>
        </div>
      );
    }

    if (i === 1) {
      return (
        <div className="cf-radios-wrap">
          <div
            className="cf-radios"
            role="radiogroup"
            aria-label="What are you looking to build?"
          >
            {services.map((s) => (
              <label className="cf-radio" key={s}>
                <input
                  className="cf-radio__input"
                  type="radio"
                  name="service"
                  value={s}
                  checked={values.service === s}
                  onChange={set("service")}
                />
                <span className="cf-radio__dot" aria-hidden="true" />
                <span className="cf-radio__text">{s}</span>
              </label>
            ))}
          </div>
          {errors.service ? (
            <p className="cf-notice" role="alert">
              {errors.service}
            </p>
          ) : null}
        </div>
      );
    }

    return (
      <div className="cf-fields">
        <Field id="cf-message" label="Tell us about your project" area>
          <textarea
            id="cf-message"
            className="cf-field__control cf-field__control--area"
            name="message"
            rows={1}
            value={values.message}
            onChange={set("message")}
          />
        </Field>
      </div>
    );
  };

  const renderActions = (i: number) => {
    if (i === 2) {
      return (
        <div className="cf-actions">
          <button
            type="button"
            className="cf-key cf-key--dark"
            onClick={sendViaWhatsapp}
          >
            <span className="cf-key__plate cf-key__plate--face">
              <WhatsappGlyph />
              Send Via Whatsapp
            </span>
            <span className="cf-key__grooves" aria-hidden="true" />
          </button>
          <button
            type="submit"
            className="cf-key cf-key--light"
            disabled={status === "sending"}
          >
            <span className="cf-key__plate cf-key__plate--face">
              {status === "sending" ? "Sending…" : "Submit"}
            </span>
            <span className="cf-key__grooves" aria-hidden="true" />
          </button>
        </div>
      );
    }
    return (
      <div className={`cf-actions${i === 1 ? " cf-actions--back" : ""}`}>
        {i === 1 ? (
          <button
            type="button"
            className="cf-back"
            onClick={() => goTo(step - 1)}
          >
            Back
          </button>
        ) : null}
        <button type="button" className="cf-key cf-key--light" onClick={next}>
          <span className="cf-key__plate" aria-hidden="true" />
          <span className="cf-key__label">Next</span>
          <ArrowRight />
          <span className="cf-key__grooves" aria-hidden="true" />
        </button>
      </div>
    );
  };

  return (
    <div className="cf">
      <form className="cf__stack" onSubmit={onSubmit} noValidate>
        {STEP_FIELDS.map((_, i) => {
          // 0 = front card, 1 = right behind it, 2 = the last one (same idea as
          // the About photo stack)
          const slot = (i - step + STEP_FIELDS.length) % STEP_FIELDS.length;
          const place =
            slot === 0
              ? "cf-pol--front"
              : slot === 1
                ? "cf-pol--back"
                : "cf-pol--back2";
          const isFront = slot === 0;

          return (
            <div
              key={i}
              className={`cf-pol ${place}`}
              inert={!isFront}
              role={isFront ? "group" : undefined}
              aria-label={
                isFront
                  ? `Question ${i + 1} of ${STEP_FIELDS.length}`
                  : undefined
              }
            >
              <div className="cf-pol__rot">
                <div className="cf__card">
                  <div
                    className="cf-progress"
                    role="progressbar"
                    aria-label="Form progress"
                    aria-valuemin={1}
                    aria-valuemax={STEP_FIELDS.length}
                    aria-valuenow={i + 1}
                  >
                    {STEP_FIELDS.map((__, n) => (
                      <span key={n} className={n <= i ? "is-on" : undefined} />
                    ))}
                  </div>

                  <div className="cf-body">
                    <p className="cf-eyebrow">Question {i + 1}</p>
                    <h3
                      className="cf-title"
                      tabIndex={-1}
                      ref={(el) => {
                        titleRefs.current[i] = el;
                      }}
                    >
                      {TITLES[i]}
                    </h3>

                    <div className="cf-step">{renderStep(i)}</div>

                    {isFront && waNotice ? (
                      <p className="cf-notice" role="alert">
                        {waNotice}
                      </p>
                    ) : null}

                    {isFront && status === "error" ? (
                      <p className="cf-notice" role="alert">
                        Something went wrong. Please try again, or message us on
                        WhatsApp.
                      </p>
                    ) : null}

                    {renderActions(i)}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </form>
    </div>
  );
}
