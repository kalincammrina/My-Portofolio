import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  Terminal,
} from "lucide-react";
import { person } from "../data/portfolio";
import Reveal from "./Reveal";

type Values = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const emptyValues: Values = { name: "", email: "", subject: "", message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** FormSubmit relays the submission straight to the inbox in person.email — no account needed.
 *  A Web3Forms access key in .env sends it through that service instead. */
const formsubmitEndpoint = `https://formsubmit.co/ajax/${person.email}`;
const web3formsEndpoint = "https://api.web3forms.com/submit";
const web3formsKey = ((import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) ?? "").trim();

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please tell me your name.";
  if (!emailPattern.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (values.subject.trim().length < 4) errors.subject = "Add a short subject line.";
  if (values.message.trim().length < 12) errors.message = "A little more detail helps — 12 characters minimum.";
  return errors;
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="grid size-8 shrink-0 place-items-center rounded-lg border border-[var(--border)] text-[var(--muted)] transition-colors duration-200 hover:border-[var(--accent-2)] hover:text-[var(--accent-2)]"
    >
      {copied ? <Check className="size-3.5 text-[var(--accent-2)]" /> : <Copy className="size-3.5" />}
    </button>
  );
}

export default function Contact() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as keyof Values;
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: validate(next)[field] }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    const firstInvalid = (Object.keys(found) as (keyof Values)[])[0];
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    const subject = values.subject.trim();
    const name = values.name.trim();
    const email = values.email.trim();
    const message = `${values.message.trim()}\n\n— ${name}\n${email}`;
    const headers = { "Content-Type": "application/json", Accept: "application/json" };

    setStatus("sending");
    try {
      const response = web3formsKey
        ? await fetch(web3formsEndpoint, {
            method: "POST",
            headers,
            body: JSON.stringify({
              name,
              email,
              subject,
              message,
              access_key: web3formsKey,
              from_name: `${name} (portfolio)`,
              replyto: email,
            }),
          })
        : await fetch(formsubmitEndpoint, {
            method: "POST",
            headers,
            body: JSON.stringify({
              name,
              email,
              subject,
              message,
              _subject: `Portfolio enquiry — ${subject}`,
              _template: "table",
              _captcha: "false",
            }),
          });

      const result = (await response.json()) as { success?: boolean | string; message?: string };
      // both services answer HTTP 200 on a failure, so check the flag itself
      if (!response.ok || String(result.success) !== "true") {
        throw new Error(result.message ?? "Request failed");
      }
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const fieldError = (field: keyof Values) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className="field-error mt-1.5 text-[0.72rem]" role="alert">
        {errors[field]}
      </p>
    ) : null;

  const channels = [
    {
      icon: Mail,
      label: "Email",
      value: person.email,
      href: `mailto:${person.email}`,
      copy: true,
    },
    {
      icon: Phone,
      label: "Phone",
      value: person.phone,
      href: `tel:${person.phoneHref}`,
      copy: true,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/kalin-cammrina",
      href: person.linkedin,
      copy: false,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/kalincammrina",
      href: person.github,
      copy: false,
    },
    {
      icon: Code2,
      label: "LeetCode",
      value: "leetcode.com/u/KalinCammrina",
      href: person.leetcode,
      copy: false,
    },
    {
      icon: Terminal,
      label: "HackerRank",
      value: "hackerrank.com/profile/kalincammrina",
      href: person.hackerrank,
      copy: false,
    },
  ];

  return (
    <section id="contact" className="section section-last relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="glow-orb"
          style={{
            width: "34rem",
            height: "34rem",
            left: "-10rem",
            bottom: "-14rem",
            background: "rgb(var(--glow) / 0.22)",
          }}
        />
        <div
          className="glow-orb"
          style={{
            width: "22rem",
            height: "22rem",
            right: "-4rem",
            top: "2rem",
            background: "color-mix(in oklab, var(--accent-3) 22%, transparent)",
          }}
        />
      </div>

      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-14">
          <Reveal>
            <span className="eyebrow">06 — Contact</span>
            <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.1rem)]">
              Let&apos;s build something <span className="gradient-text">worth shipping</span>.
            </h2>
            <p className="mt-5 max-w-md text-[0.93rem] leading-relaxed text-[var(--muted)]">
              I&apos;m looking for internships and early-career work in full stack development, mobile
              applications and cloud engineering. If you&apos;re hiring — or you just want a second pair of
              hands on a prototype — my inbox is open.
            </p>

            <ul className="mt-8 space-y-2">
              {channels.map((channel) => {
                const Icon = channel.icon;
                const content = (
                  <>
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-[var(--border)] text-[var(--muted)] transition-colors duration-300 group-hover:border-[var(--accent-2)] group-hover:text-[var(--accent-2)]">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[var(--muted)]">
                        {channel.label}
                      </span>
                      <span className="block truncate text-[0.85rem] text-[var(--text)]">
                        {channel.value}
                      </span>
                    </span>
                  </>
                );

                return (
                  <li key={channel.label}>
                    <div className="group flex items-center gap-3 rounded-xl border border-transparent py-1.5 transition-colors duration-300 hover:border-[var(--border)] hover:bg-[var(--surface)]">
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={channel.href.startsWith("http") ? "_blank" : undefined}
                          rel={channel.href.startsWith("http") ? "noreferrer noopener" : undefined}
                          className="flex min-w-0 flex-1 items-center gap-3 px-2"
                        >
                          {content}
                          {channel.href.startsWith("http") ? (
                            <ArrowUpRight
                              className="size-3.5 shrink-0 text-[var(--muted)] transition-colors group-hover:text-[var(--accent-2)]"
                              aria-hidden="true"
                            />
                          ) : null}
                        </a>
                      ) : (
                        <div className="flex min-w-0 flex-1 items-center gap-3 px-2">{content}</div>
                      )}
                      {channel.copy ? (
                        <div className="pr-2">
                          <CopyButton value={channel.value} label={channel.label} />
                        </div>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card p-6 sm:p-8">
              {status === "sent" ? (
                <div className="flex min-h-[26rem] flex-col items-center justify-center text-center">
                  <span className="grid size-12 place-items-center rounded-full border border-[var(--accent-2)] text-[var(--accent-2)]">
                    <CheckCircle2 className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl">Message sent</h3>
                  <p className="mt-2 max-w-sm text-[0.85rem] leading-relaxed text-[var(--muted)]">
                    It is on its way to <span className="text-[var(--text)]">{person.email}</span> — I read
                    every message and usually reply within a day.
                  </p>
                  <a
                    href={`mailto:${person.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(
                      `${values.message}\n\n— ${values.name}\n${values.email}`,
                    )}`}
                    className="btn btn-primary mt-6"
                  >
                    <Mail className="size-4" aria-hidden="true" />
                    Email me directly
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setValues(emptyValues);
                      setErrors({});
                    }}
                    className="mt-3 text-[0.78rem] text-[var(--muted)] underline-offset-4 transition-colors hover:text-[var(--text)] hover:underline"
                  >
                    Write another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-lg tracking-tight">Send a message</h3>
                    <span className="chip">
                      <span className="size-1.5 rounded-full bg-[var(--accent-2)]" aria-hidden="true" />
                      Replies within a day
                    </span>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="label" htmlFor="contact-name">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        placeholder="Your name"
                        className="field"
                        required
                      />
                      {fieldError("name")}
                    </div>

                    <div>
                      <label className="label" htmlFor="contact-email">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        placeholder="you@company.com"
                        className="field"
                        required
                      />
                      {fieldError("email")}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="label" htmlFor="contact-subject">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                      placeholder="Internship, project or collaboration"
                      className="field"
                      required
                    />
                    {fieldError("subject")}
                  </div>

                  <div className="mt-4">
                    <label className="label" htmlFor="contact-message">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={6}
                      value={values.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      placeholder="A little context helps — what are you building, and where could I fit in?"
                      className="field resize-y"
                      required
                    />
                    {fieldError("message")}
                  </div>

                  {status === "error" ? (
                    <p
                      role="alert"
                      className="mt-4 rounded-xl px-3.5 py-2.5 text-[0.78rem] leading-relaxed text-[var(--text)]"
                      style={{
                        border: "1px solid color-mix(in oklab, #ef4444 40%, transparent)",
                        background: "color-mix(in oklab, #ef4444 8%, transparent)",
                      }}
                    >
                      That didn&apos;t go through. Try again, or email me directly at{" "}
                      <a href={`mailto:${person.email}`} className="underline underline-offset-4">
                        {person.email}
                      </a>
                      .
                    </p>
                  ) : null}

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-[15rem] font-mono text-[0.58rem] leading-relaxed uppercase tracking-[0.1em] text-[var(--muted)]">
                      Goes straight to {person.email}.
                    </p>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="btn btn-primary group shrink-0 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {status === "sending" ? "Sending…" : "Send message"}
                      <Send
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
