import { useState } from "react";
import { FiMail, FiPhone, FiSend } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import Section from "./Section.jsx";
import Spot from "./Spot.jsx";
import Socials from "./Socials.jsx";
import { profile } from "../data.js";

const purposes = ["Full-time or internship opportunity", "Project collaboration or freelance", "Mentorship or advice", "Networking", "Other"];

export default function Contact() {
  const [state, setState] = useState("idle"); // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return; // spam trap
    setState("sending");
    try {
      const res = await fetch(profile.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          purpose: data.purpose,
          message: data.message,
          _subject: `Portfolio message from ${data.name} (${data.purpose})`,
          _replyto: data.email,
          _captcha: "false",
          _template: "table",
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  const rows = [
    { icon: <FiMail />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: <FiPhone />, label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}` },
    { icon: <FaWhatsapp />, label: "WhatsApp", value: "Chat on WhatsApp", href: `https://wa.me/${profile.whatsapp}` },
  ];

  return (
    <Section id="contact" label="09. Contact" title="Let's build something amazing together." intro="Have a role, a project or a question? Send a message and I will reply by email.">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <ul className="space-y-3">
            {rows.map((r) => (
              <Spot as="li" key={r.label}>
                <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="relative flex items-center gap-4 p-4">
                  <span className="btn-grad grid size-11 shrink-0 place-items-center rounded-full text-xl">{r.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-sm text-base-content/60">{r.label}</span>
                    <span className="block break-words font-semibold">{r.value}</span>
                  </span>
                </a>
              </Spot>
            ))}
          </ul>
          <div className="mt-6">
            <p className="mb-3 font-semibold">Other ways to connect</p>
            <Socials />
          </div>
        </div>

        <form onSubmit={onSubmit} className="glass rounded-box p-6 sm:p-8" aria-describedby="form-status">
          <h3 className="text-2xl font-semibold">I&apos;m all ears</h3>
          <p className="mb-5 mt-1 text-sm text-base-content/65">Fill out the form and I will get back to you as soon as possible.</p>
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">Your name</span>
              <input name="name" required maxLength={80} autoComplete="name" className="input w-full bg-base-100/60" placeholder="Your full name" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">Your email</span>
              <input name="email" type="email" required maxLength={120} autoComplete="email" className="input w-full bg-base-100/60" placeholder="you@example.com" />
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-sm font-medium">Purpose</span>
            <select name="purpose" className="select w-full bg-base-100/60" defaultValue={purposes[0]}>
              {purposes.map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
          <label className="mb-5 mt-4 block">
            <span className="mb-1.5 block text-sm font-medium">Message</span>
            <textarea name="message" required minLength={10} maxLength={2000} rows={5} className="textarea w-full bg-base-100/60" placeholder="How can I help?" />
          </label>
          <button type="submit" className="btn btn-grad w-full rounded-full" disabled={state === "sending"}>
            {state === "sending" ? <span className="loading loading-spinner" /> : <FiSend />}
            {state === "sending" ? "Sending" : "Send message"}
          </button>
          <div id="form-status" role="status" aria-live="polite" className="mt-4 text-sm">
            {state === "sent" && <p className="font-medium text-success">Message sent. Thank you, I will reply soon.</p>}
            {state === "error" && (
              <p className="font-medium text-error">
                The message could not be sent. Please email me directly at <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>.
              </p>
            )}
          </div>
        </form>
      </div>
    </Section>
  );
}
