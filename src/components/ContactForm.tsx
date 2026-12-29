"use client";

import { AnimatePresence, m } from "motion/react";
import { useState, type FormEvent } from "react";
import { gentle } from "@/lib/motion";

type Status = "idle" | "sending" | "sent" | "opened" | "failed";

const messages: Record<Exclude<Status, "idle" | "sending">, string> = {
  sent: "Thanks, your message was sent.",
  opened: "Your email app should open with the message ready to send. If it does not, write to",
  failed: "The message could not be sent. Please write to",
};

const field =
  "mt-1 block w-full border-b border-line bg-transparent py-1.5 text-base text-white placeholder:text-[#bcbcbc] focus:border-white focus:outline-none focus-visible:shadow-[0_1px_0_0_#fff] lg:text-sm";

/** Sends through /api/contact when it is configured, otherwise opens the visitor's email app. */
export function ContactForm({ email, canSend }: { email: string; canSend: boolean }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!canSend) {
      const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus("opened");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <label className="block text-sm text-muted-dark uppercase">
        Name
        <input name="name" required maxLength={100} autoComplete="name" placeholder="What’s your name?" className={field} />
      </label>
      <label className="block text-sm text-muted-dark uppercase">
        Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="What’s your email?" className={field} />
      </label>
      <label className="block text-sm text-muted-dark uppercase">
        Message
        <textarea name="message" required maxLength={5000} rows={3} placeholder="Hello Ayush, Can you help me with..." className={`${field} resize-y`} />
      </label>
      {/* Bots fill this in, people never see it. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <m.button
        type="submit"
        disabled={status === "sending"}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={gentle}
        className="mt-6 min-h-11 w-full rounded-[5px] bg-white text-sm font-medium text-black uppercase disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </m.button>

      <div role="status" className="min-h-10 text-sm">
        <AnimatePresence mode="wait">
          {status !== "idle" && status !== "sending" && (
            <m.p key={status} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {messages[status]}{" "}
              {status !== "sent" && (
                <a href={`mailto:${email}`} className="underline underline-offset-4">
                  {email}
                </a>
              )}
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
