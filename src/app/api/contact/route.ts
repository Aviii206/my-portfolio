import { links } from "@/data/portfolio";

const LIMITS = { name: 100, email: 200, message: 5000 };

export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "Email is not configured" }, { status: 503 });

  const body: unknown = await request.json().catch(() => null);
  if (typeof body !== "object" || body === null) {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  const data = body as Record<string, unknown>;
  if (data.website) return Response.json({ ok: true }); // honeypot

  const read = (field: keyof typeof LIMITS) => {
    const value = data[field];
    const text = typeof value === "string" ? value.trim() : "";
    return text && text.length <= LIMITS[field] ? text : null;
  };
  const name = read("name")?.replace(/\s+/g, " ");
  const email = read("email");
  const message = read("message");
  if (!name || !message || !email || !/^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(email)) {
    return Response.json({ error: "Please fill in every field" }, { status: 400 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to: [links.email],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\n${name}\n${email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return Response.json({ ok: true });
    console.error("Resend rejected the message", response.status);
  } catch (error) {
    console.error("Resend request failed", error);
  }
  return Response.json({ error: "Could not send the message" }, { status: 502 });
}
