// receives the contact form and emails it through resend
import { contactEmail } from "./email.js";

// the same limits as the form's maxlength
const LIMITS = { firstName: 100, lastName: 100, email: 200, phone: 30, message: 5000 };
const REQUIRED = ["firstName", "email", "message"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const reply = (status) => Response.json({ ok: status === 200 }, { status });

export default {
  async fetch(request, env) {
    if (request.method !== "POST") return reply(405);
    if (request.headers.get("Origin") !== env.ALLOWED_ORIGIN) return reply(403);

    let form;
    try {
      form = await request.formData();
    } catch {
      return reply(400);
    }

    // people can't see this field, bots fill it. pretend it worked
    if (form.get("website")) return reply(200);

    const values = Object.fromEntries(
      Object.keys(LIMITS).map((name) => [name, String(form.get(name) ?? "").trim()]),
    );
    const invalid =
      REQUIRED.some((name) => !values[name]) ||
      Object.entries(LIMITS).some(([name, max]) => values[name].length > max) ||
      !EMAIL.test(values.email);
    if (invalid) return reply(400);

    const ip = request.headers.get("CF-Connecting-IP") ?? "local";
    const { success } = await env.CONTACT_LIMITER.limit({ key: ip });
    if (!success) return reply(429);

    // the message isn't stored anywhere, so if the email fails the visitor has to know
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
          "User-Agent": "contact-form/1.0",
        },
        body: JSON.stringify({
          from: env.CONTACT_EMAIL_FROM,
          to: env.CONTACT_EMAIL_TO,
          reply_to: values.email, // "reply" writes to the visitor
          ...contactEmail(values),
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`resend ${res.status}: ${await res.text()}`);
    } catch (err) {
      console.error("[contact]", err);
      return reply(502);
    }

    return reply(200);
  },
};
