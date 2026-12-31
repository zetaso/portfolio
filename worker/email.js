// the design of the contact form's email. email apps ignore most css: inline styles only

/** visitors write these values: without this they could put their own html in the email */
const escapeHtml = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export function contactEmail({ firstName, lastName, email, phone, message }) {
  const name = `${firstName} ${lastName}`.replace(/\s+/g, " ").trim();
  const contact = [email, phone].filter(Boolean).join(" · ");

  return {
    subject: `cetaceo.dev: message from ${name}`,
    html: `<!DOCTYPE html>
<html>
<body style="margin: 0; padding: 24px 12px; background: #fafaf0; color: #151515; font-family: Arial, Helvetica, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; padding: 24px; background: #f0f0e6; border-radius: 16px;">
    <div style="font-size: 20px; font-weight: bold;">${escapeHtml(name)}</div>
    <div style="padding-top: 4px; font-size: 14px;">${escapeHtml(contact)}</div>
    <div style="padding-top: 24px; font-size: 16px; line-height: 1.6; word-break: break-word;">${escapeHtml(message).replace(/\r?\n/g, "<br>")}</div>
  </div>
</body>
</html>`,
    text: `${name}\n${contact}\n\n${message}`,
  };
}
