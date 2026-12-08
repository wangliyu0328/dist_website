// 收件地址必须与 wrangler.jsonc 中 send_email.destination_address 一致
const CONTACT_TO = "wangliyu202303@gmail.com";
const CONTACT_FROM = "contact@trustbridgeequipment.com";

function json(body, status = 200) {
  return Response.json(body, { status });
}

function clean(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 非接口请求交回静态资源（含 SPA 回退）
    if (url.pathname !== "/api/submit") {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== "POST") {
      return new Response("Method not allowed", {
        status: 405,
        headers: { Allow: "POST" },
      });
    }

    let data;
    try {
      data = await request.json();
    } catch {
      return json({ ok: false, error: "Invalid JSON body" }, 400);
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return json({ ok: false, error: "Invalid payload" }, 400);
    }

    const name = clean(data.name, 100);
    const email = clean(data.email, 200);
    const company = clean(data.company, 200);
    const phone = clean(data.phone, 50);
    const message = clean(data.message ?? data.projectDetails, 5000);

    if (!name) return json({ ok: false, error: "Name is required" }, 400);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ ok: false, error: "A valid email is required" }, 400);
    }
    if (!message) return json({ ok: false, error: "Message is required" }, 400);

    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      ...(company ? [`Company: ${company}`] : []),
      ...(phone ? [`Phone: ${phone}`] : []),
      "",
      message,
      "",
      `Received: ${new Date().toISOString()}`,
    ].join("\n");

    try {
      await env.EMAIL.send({
        to: CONTACT_TO,
        from: CONTACT_FROM,
        replyTo: email,
        subject: `New contact form enquiry: ${name}`,
        text,
        html: `<pre style="white-space:pre-wrap;font-family:inherit">${escapeHtml(text)}</pre>`,
      });
    } catch (error) {
      console.error("send_email failed:", error);
      return json({ ok: false, error: "Email delivery failed" }, 502);
    }

    return json({ ok: true });
  },
};
