"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { Animal } from "../animals/Animal";
import { Arrow } from "../shell/Icons";
import {
  budgetRanges,
  contactLimits,
  formatContactMessage,
  normaliseContactFields,
  projectTypes,
  validateContact,
  type ContactErrors,
  type ContactFields,
} from "./contact-data";
import "./contact.css";

type ContactSectionProps = {
  email?: string;
  socials?: readonly { label: string; href: string }[];
  endpoint?: string | null;
};

type Submission =
  | { kind: "idle" | "sending" | "success" | "draft" }
  | { kind: "error"; message: string };

const defaultSubject = "Hello, Creative Shelter!";

function mailDraftUrl(email: string, fields?: ContactFields) {
  const subject = fields?.project ? `Shelter inquiry · ${fields.project}` : defaultSubject;
  const hasContent = fields && (fields.name || fields.email || fields.message || fields.project);
  const body = hasContent ? `&body=${encodeURIComponent(formatContactMessage(fields))}` : "";
  return `mailto:${email}?subject=${encodeURIComponent(subject)}${body}`;
}

function FieldError({ name, errors }: { name: keyof ContactFields; errors: ContactErrors }) {
  return errors[name] && <p className="contact-field-error" id={`contact-${name}-error`}>{errors[name]}</p>;
}

function focusInvalidField(form: HTMLFormElement, errors: ContactErrors) {
  const first = Object.keys(errors)[0];
  if (!first) return;
  requestAnimationFrame(() => {
    const field = form.elements.namedItem(first);
    if (field instanceof HTMLElement) field.focus();
  });
}

export function ContactSection({ email = "", socials = [], endpoint = "/api/contact" }: ContactSectionProps) {
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<Submission>({ kind: "idle" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [formActive, setFormActive] = useState(false);
  const [typing, setTyping] = useState(false);
  const [submitReady, setSubmitReady] = useState(false);
  const [catAwake, setCatAwake] = useState(false);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const formRef = useRef<HTMLFormElement>(null);
  const submitting = useRef(false);
  const requestId = useRef<string | undefined>(undefined);
  const socialsAvailable = socials.filter(({ href, label }) => href && label);

  useEffect(() => {
    setReady(true);
    return () => clearTimeout(typingTimer.current);
  }, []);

  const animalState = status.kind === "success" ? "celebrating"
    : status.kind === "sending" ? "waiting"
    : submitReady ? "excited"
    : typing ? "typing"
    : formActive || catAwake ? "curious"
    : "sleeping";

  const fieldProps = (name: keyof ContactFields) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  function onChange(event: FormEvent<HTMLFormElement>) {
    requestId.current = undefined;
    const changed = (event.target as HTMLInputElement).name as keyof ContactFields;
    if (errors[changed]) setErrors((previous) => ({ ...previous, [changed]: undefined }));
    if (status.kind === "success" || status.kind === "draft") setStatus({ kind: "idle" });

    setTyping(true);
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => setTyping(false), 700);
  }

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const fields = normaliseContactFields(values);
    const fieldErrors = validateContact(fields);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length) {
      setStatus({ kind: "error", message: "Check the highlighted fields and try again." });
      focusInvalidField(form, fieldErrors);
      return;
    }

    if (endpoint === null) {
      setStatus({ kind: "draft" });
      window.location.assign(mailDraftUrl(email, fields));
      return;
    }

    submitting.current = true;
    requestId.current ??= globalThis.crypto?.randomUUID?.();
    setStatus({ kind: "sending" });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, website: values.website, requestId: requestId.current }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json() as { sent?: boolean; message?: string; errors?: ContactErrors };
      if (!response.ok || result.sent !== true) {
        setStatus({ kind: "error", message: result.message || "We couldn’t send your message. Try again or open an email draft below." });
        if (result.errors) {
          setErrors(result.errors);
          focusInvalidField(form, result.errors);
        }
        return;
      }

      form.reset();
      requestId.current = undefined;
      setStatus({ kind: "success" });
    } catch {
      setStatus({ kind: "error", message: "We couldn’t connect to the shelter. Try again or open an email draft below." });
    } finally {
      submitting.current = false;
    }
  }

  function openMailDraft(event: MouseEvent<HTMLAnchorElement>) {
    if (!formRef.current) return;
    const fields = normaliseContactFields(Object.fromEntries(new FormData(formRef.current)));
    event.currentTarget.href = mailDraftUrl(email, fields);
  }

  return (
    <section id="contact" className="contact-section" data-theme="dark" aria-labelledby="contact-heading">
      <div className="contact-inner">
        <p className="contact-kicker"><span aria-hidden="true">05</span> Say hello</p>
        <div className="contact-grid">
          <div className="contact-intro">
            <h2 id="contact-heading">Let’s make something <em>worth wagging about.</em></h2>
            <p className="contact-description">Whether it’s a new brand, a creative collaboration or simply a friendly hello, the shelter door is always open.</p>

            {(email || socialsAvailable.length > 0) && <div className="contact-links">
              {email && <a className="contact-email" href={`mailto:${email}`}>{email} <Arrow direction="diagonal" /></a>}
              {socialsAvailable.length > 0 && <ul className="contact-socials" aria-label="Social profiles">
                {socialsAvailable.map(({ href, label }) => <li key={href}><a href={href}>{label}<Arrow direction="diagonal" /></a></li>)}
              </ul>}
            </div>}

            <div className="contact-companion">
              <button type="button" className="contact-cat" aria-label="Keep the shelter cat awake" aria-pressed={catAwake} onClick={() => setCatAwake((awake) => !awake)}>
                <Animal species="cat" state={animalState} />
              </button>
              <span className="contact-companion-note" aria-hidden="true">{status.kind === "success" ? "special delivery!" : status.kind === "sending" ? "one moment…" : formActive || catAwake ? "oh, hello there!" : "on mail duty"}</span>
            </div>
          </div>

          <form ref={formRef} className="contact-form" method="post" action={endpoint ?? undefined} noValidate onSubmit={sendMessage} onChange={onChange}
            onFocus={() => setFormActive(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setFormActive(false);
            }}>
            <fieldset className="contact-form-fields" aria-label="Message details" disabled={!ready || status.kind === "sending"}>
              <div className="contact-form-pair">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your name</label>
                  <input {...fieldProps("name")} autoComplete="name" placeholder="Jane Doe" maxLength={contactLimits.name} required />
                  <FieldError name="name" errors={errors} />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-email">Your email</label>
                  <input {...fieldProps("email")} type="email" autoComplete="email" placeholder="jane@example.com" maxLength={contactLimits.email} required />
                  <FieldError name="email" errors={errors} />
                </div>
              </div>

              <div className="contact-form-pair">
                <div className="contact-field">
                  <label htmlFor="contact-project">Project type</label>
                  <select {...fieldProps("project")} defaultValue="" required>
                    <option value="" disabled>Choose a type</option>
                    {projectTypes.map((type) => <option key={type}>{type}</option>)}
                  </select>
                  <FieldError name="project" errors={errors} />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-budget">Budget <span>(optional)</span></label>
                  <select {...fieldProps("budget")} defaultValue="">
                    <option value="">Select a range</option>
                    {budgetRanges.map((range) => <option key={range}>{range}</option>)}
                  </select>
                  <FieldError name="budget" errors={errors} />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">What are you dreaming up?</label>
                <textarea {...fieldProps("message")} placeholder="Tell me a little about your idea…" rows={3} minLength={10} maxLength={contactLimits.message} required />
                <FieldError name="message" errors={errors} />
              </div>

              <div className="contact-honeypot" aria-hidden="true">
                <label htmlFor="contact-website">Leave this empty</label>
                <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
            </fieldset>

            <div className="contact-form-actions">
              <button type="submit" className="contact-send" disabled={!ready} aria-disabled={status.kind === "sending" || undefined}
                onPointerEnter={() => setSubmitReady(true)} onPointerLeave={() => setSubmitReady(false)}
                onFocus={() => setSubmitReady(true)} onBlur={() => setSubmitReady(false)}>
                {endpoint === null ? "Open email draft" : status.kind === "sending" ? "Sending…" : "Send message"}
                <Arrow direction="diagonal" />
              </button>
              {endpoint !== null && <a className="contact-draft" href={mailDraftUrl(email)} onClick={openMailDraft}>Open an email draft</a>}
            </div>

            <div className="contact-status" aria-live="polite" aria-atomic="true">
              {status.kind === "sending" && <p>Sending your message…</p>}
              {status.kind === "error" && <p className="contact-status-error">{status.message}</p>}
              {status.kind === "success" && <p className="contact-status-success">Your message has found its way home!</p>}
              {status.kind === "idle" && endpoint === null && !email && <p>A contact address hasn’t been added yet. You can prepare a draft and add a recipient in your email app.</p>}
              {status.kind === "draft" && <p>{email ? "Send the draft from your email app when it opens." : "Add a recipient in your email app before sending the draft."}</p>}
            </div>
            <noscript>
              {endpoint === null
                ? <a className="contact-draft" href={mailDraftUrl(email)}>Open a blank email draft</a>
                : <p className="contact-status">Open an email draft to send your message.</p>}
            </noscript>
          </form>
        </div>
      </div>
    </section>
  );
}
