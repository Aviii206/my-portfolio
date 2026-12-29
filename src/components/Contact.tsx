import { contact, links } from "@/data/portfolio";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";

const short = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

export function Contact() {
  const rows = [
    { href: `mailto:${links.email}`, text: links.email, label: "Email" },
    { href: links.github, text: short(links.github), label: "GitHub" },
    { href: links.linkedin, text: "LinkedIn", label: "LinkedIn" },
  ];

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      data-nav-theme="dark"
      className="bg-ink px-5 sm:px-10"
    >
      <div className="mx-auto grid min-h-svh max-w-[1012px] items-center gap-16 pt-28 pb-20 lg:grid-cols-[minmax(0,1fr)_287px] lg:gap-24">
        <Reveal>
          <h2
            id="contact-title"
            className="text-[clamp(2.5rem,11vw,4rem)] leading-[1.22] font-extralight uppercase"
          >
            Let’s work <span className="block">together</span>
          </h2>
          <p className="mt-5 max-w-[525px] text-lg lg:text-xl lg:font-extralight">{contact.intro}</p>
          <ul className="mt-9 space-y-2">
            {rows.map((row) => (
              <li key={row.href}>
                <a
                  href={row.href}
                  aria-label={row.text === row.label ? undefined : `${row.label}: ${row.text}`}
                  className="inline-block py-1.5 text-lg font-normal break-all underline-offset-4 hover:underline sm:text-2xl"
                >
                  {row.text}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm email={links.email} canSend={Boolean(process.env.RESEND_API_KEY)} />
        </Reveal>
      </div>
    </section>
  );
}
