const ALLOWED_ORIGINS = new Set([
  "https://www.trustbridgeequipment.com",
  "https://trustbridgeequipment.com",
]);

// 本地开发时 Vite 可能是 IPv6 的 [::1]
const LOCAL_ORIGIN = /^http:\/\/(?:localhost|127\.0\.0\.1|\[::1\]):\d+$/;

function corsHeaders(request) {
  const headers = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
  const origin = request.headers.get("Origin");
  if (origin) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers.Vary = "Origin";
  }
  return headers;
}

function jsonResponse(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, "Content-Type": "application/json" },
  });
}

function clean(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]
  );
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const originAllowed =
      !origin || ALLOWED_ORIGINS.has(origin) || LOCAL_ORIGIN.test(origin);
    const cors = corsHeaders(request);

    if (!originAllowed) {
      return jsonResponse({ ok: false, error: "Origin not allowed" }, 403, {});
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== "POST") {
      return new Response("Method not allowed", {
        status: 405,
        headers: { ...cors, Allow: "POST, OPTIONS" },
      });
    }

    let data;
    try {
      data = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: "Invalid JSON body" }, 400, cors);
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return jsonResponse({ ok: false, error: "Invalid payload" }, 400, cors);
    }

    const name = clean(data.name, 100);
    const email = clean(data.email, 200);
    const company = clean(data.company, 200);
    const phone = clean(data.phone, 50);
    const message = clean(data.message ?? data.projectDetails, 5000);

    if (!name) return jsonResponse({ ok: false, error: "Name is required" }, 400, cors);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ ok: false, error: "A valid email is required" }, 400, cors);
    }
    if (!message) return jsonResponse({ ok: false, error: "Message is required" }, 400, cors);

    const lines = [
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
        to: env.CONTACT_TO,
        from: env.CONTACT_FROM,
        replyTo: email,
        subject: `New enquiry from ${name}`,
        text: lines,
        html: `<pre style="font-family:inherit;white-space:pre-wrap">${escapeHtml(lines)}</pre>`,
      });
    } catch (error) {
      console.error("send_email failed:", error);
      return jsonResponse({ ok: false, error: "Email delivery failed" }, 502, cors);
    }

    return jsonResponse({ ok: true }, 200, cors);
  },
};
