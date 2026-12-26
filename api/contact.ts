import nodemailer from "nodemailer";

/**
 * Sends the contact form to my inbox through my own Gmail account.
 * Needs GMAIL_APP_PASSWORD in the Vercel project's environment variables.
 */
const INBOX = process.env.GMAIL_USER ?? "azdjerou@gmail.com";

const limits = { name: 100, email: 200, subject: 200, message: 5000 } as const;
type Field = keyof typeof limits;
const topics = ["job", "project", "research", "hello"];

const json = (status: number, body: object) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** A light brake on repeated sends. It only lives as long as this function instance does. */
const WINDOW = 10 * 60_000;
const MAX_SENDS = 5;
const recent = new Map<string, number[]>();
const tooMany = (ip: string) => {
  const now = Date.now();
  for (const [key, times] of recent) if (now - times[times.length - 1] > WINDOW) recent.delete(key);
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (times.length >= MAX_SENDS) return true;
  recent.set(ip, [...times, now]);
  return false;
};

const sameSite = (request: Request) => {
  try {
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    return new URL(request.headers.get("origin") ?? "").host === host;
  } catch {
    return false;
  }
};

export async function POST(request: Request) {
  if (!sameSite(request)) return json(403, { error: "forbidden" });

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return json(400, { error: "invalid" });
  }

  // a hidden field that only bots fill in
  if (body.website) return json(400, { error: "invalid" });

  const form = {} as Record<Field, string>;
  for (const field of Object.keys(limits) as Field[]) {
    const raw = body[field];
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value || value.length > limits[field]) return json(400, { error: "invalid", field });
    // only the message may span several lines
    form[field] = field === "message" ? value : value.replace(/\s+/g, " ");
  }
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(form.email)) return json(400, { error: "invalid", field: "email" });
  const topic = topics.find((t) => t === body.topic);

  const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!password) {
    console.error("GMAIL_APP_PASSWORD is not set");
    return json(500, { error: "unavailable" });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (tooMany(ip)) return json(429, { error: "too many messages" });

  try {
    await nodemailer
      .createTransport({ host: "smtp.gmail.com", port: 465, secure: true, connectionTimeout: 8000, socketTimeout: 8000, auth: { user: INBOX, pass: password } })
      .sendMail({
        from: { name: `${form.name} (portfolio)`, address: INBOX },
        to: INBOX,
        // Reply in Gmail answers the visitor
        replyTo: { name: form.name, address: form.email },
        subject: `[Portfolio] ${form.subject}`,
        text: `${form.message}\n\n--\n${form.name}\n${form.email}${topic ? `\nLabel: ${topic}` : ""}`,
      });
    return json(200, { ok: true });
  } catch (error) {
    // the code says why (EAUTH means Gmail refused the password) without logging the message
    console.error("Contact email failed:", (error as { code?: string }).code ?? "unknown");
    return json(502, { error: "not sent" });
  }
}
