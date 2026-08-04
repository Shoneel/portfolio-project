import emailjs from "@emailjs/browser";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { contactMethods } from "../content";
import { RESUME_REQUEST_EVENT, RESUME_REQUEST_MESSAGE, requestResume } from "../lib/resumeRequest";

type Status = { kind: "idle" | "success" | "error"; message: string };

const getConfig = () => ({
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined,
});

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });

  // A "Request resume" control anywhere on the page primes this form. The
  // inputs are uncontrolled, so writing to them directly is safe.
  useEffect(() => {
    const onRequest = () => {
      const form = formRef.current;
      if (!form) return;
      const message = form.elements.namedItem("message") as HTMLTextAreaElement | null;
      const name = form.elements.namedItem("name") as HTMLInputElement | null;
      if (message && !message.value.trim()) message.value = RESUME_REQUEST_MESSAGE;
      // preventScroll so the focus doesn't fight the anchor's smooth scroll.
      name?.focus({ preventScroll: true });
    };
    window.addEventListener(RESUME_REQUEST_EVENT, onRequest);
    return () => window.removeEventListener(RESUME_REQUEST_EVENT, onRequest);
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { serviceId, templateId, publicKey } = getConfig();
    if (!serviceId || !templateId || !publicKey) {
      setStatus({ kind: "error", message: "Email delivery is not configured yet. Add the Vite EmailJS variables to enable this form." });
      return;
    }
    if (!formRef.current) return;

    setSending(true);
    setStatus({ kind: "idle", message: "" });
    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      formRef.current.reset();
      setStatus({ kind: "success", message: "Message sent successfully. I will get back to you soon." });
    } catch {
      setStatus({ kind: "error", message: "Unable to send your message right now. Please try again." });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="border-t border-white/10 bg-[#f5d000] text-black">
      <div className="section-shell section-space" data-reveal-group>
        <p data-reveal className="text-xs font-bold uppercase tracking-[0.28em]">06 / Contact</p>
        <div className="mt-6 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal>
            <h2 className="font-display text-[clamp(3.2rem,7vw,7rem)] font-semibold leading-[0.88] tracking-[-0.065em]">Build the system. Improve the operation.</h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-black/70">Reach out about senior software engineering, platform modernization, DevOps, cloud infrastructure, or digital transformation work.</p>
            <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-black/20 bg-black/20 sm:grid-cols-2">
              {contactMethods.map((method) => (
                <a key={method.label} href={method.href} onClick={method.href === "#contact" ? requestResume : undefined} className="contact-method">
                  <span className="contact-method-label">{method.label}</span>
                  <span className="mt-2 block text-sm font-semibold">{method.value} <span aria-hidden="true">↗</span></span>
                </a>
              ))}
            </div>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} data-reveal className="rounded-[1.5rem] bg-black p-6 text-white sm:p-9">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="form-label"><span>Name</span><input name="name" type="text" required placeholder="Your name" className="form-input" /></label>
              <label className="form-label"><span>Email</span><input name="email" type="email" required placeholder="you@company.com" className="form-input" /></label>
            </div>
            <label className="form-label mt-7"><span>Message</span><textarea name="message" required rows={6} placeholder="Tell me about the system or operational challenge." className="form-input resize-none" /></label>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button type="submit" disabled={sending} className="button button-accent magnetic disabled:opacity-50">{sending ? "Sending..." : "Send message"} <span aria-hidden="true">↗</span></button>
              <p className={`max-w-sm text-sm ${status.kind === "success" ? "text-emerald-400" : status.kind === "error" ? "text-rose-400" : "text-white/45"}`} role={status.kind === "error" ? "alert" : "status"} aria-live="polite" aria-label="Contact form status">{status.message}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
