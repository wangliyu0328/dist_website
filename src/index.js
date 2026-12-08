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

function formatSubmittedAt(date) {
  try {
    return date.toLocaleString("sv-SE", { timeZone: "Asia/Shanghai" }).slice(0, 16);
  } catch {
    return date.toISOString().slice(0, 16).replace("T", " ");
  }
}

function buildEmailHtml({ name, email, company, phone, country, message, submittedAt }) {
  const navy = "#1D2F6F";
  const rows = [
    ["姓名 Name", escapeHtml(name)],
    [
      "邮箱 Email",
      `<a href="mailto:${escapeHtml(email)}" style="color:#22345C;text-decoration:none;">${escapeHtml(email)}</a>`,
    ],
    ["电话 Phone", escapeHtml(phone || "未填写")],
    ["公司 Company", escapeHtml(company || "未填写")],
    ["国家 Country", escapeHtml(country || "未填写")],
  ]
    .map(
      ([label, value], index, all) => `
                <tr>
                  <td width="130" bgcolor="#F7F8FB" style="padding:13px 18px;font-size:16px;color:#3A4763;background:#F7F8FB;border-right:1px solid #E2E6EF;${
                    index < all.length - 1 ? "border-bottom:1px dashed #E2E6EF;" : ""
                  }">${label}</td>
                  <td bgcolor="#EAF1FB" style="padding:13px 18px;font-size:16px;color:#22345C;background:#EAF1FB;${
                    index < all.length - 1 ? "border-bottom:1px dashed #DCE4F2;" : ""
                  }">${value}</td>
                </tr>`
    )
    .join("");

  const subjectLine = `【新询盘】${escapeHtml(company || name)} - ${escapeHtml(country || "未填写")} - ${submittedAt}`;
  const sectionHeading = (title, en) => `
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td width="16" style="vertical-align:middle;">
                      <div style="width:16px;height:16px;background:${navy};font-size:0;line-height:0;mso-line-height-rule:exactly;">&nbsp;</div>
                    </td>
                    <td width="12" style="width:12px;font-size:0;line-height:0;">&nbsp;</td>
                    <td style="vertical-align:middle;font-size:22px;font-weight:700;color:#24324F;">${title}
                      <span style="font-size:15px;font-weight:400;color:#7B869B;margin-left:8px;">${en}</span>
                    </td>
                  </tr>
                </table>`;

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${subjectLine}</title>
</head>
<body style="margin:0;padding:0;background:#F2F4F8;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F2F4F8;padding:24px 0;">
    <tr>
      <td align="center">
        <table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" style="width:640px;max-width:640px;background:#FFFFFF;font-family:'Segoe UI','Microsoft YaHei',Arial,sans-serif;">
          <tr>
            <td style="padding:28px 36px 20px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="118" style="vertical-align:middle;padding-right:16px;">
                    <img src="https://www.trustbridgeequipment.com/assets/1123.png" width="104" alt="TrustBridge Equipment" style="display:block;width:104px;height:auto;border:0;">
                  </td>
                  <td style="vertical-align:middle;">
                    <div style="font-size:26px;font-weight:700;color:${navy};line-height:1.2;">TB TrustBridge Equipment</div>
                    <div style="font-size:15px;margin-top:6px;">
                      <a href="https://www.trustbridgeequipment.com" style="color:#66738C;text-decoration:none;">www.trustbridgeequipment.com</a>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td height="5" bgcolor="${navy}" style="background:${navy};height:5px;line-height:5px;font-size:0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding:22px 36px 18px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td bgcolor="#ECECEC" style="background:#ECECEC;color:#555555;font-size:14px;padding:6px 12px;white-space:nowrap;">邮件主题 Subject</td>
                  <td style="padding-left:14px;font-size:16px;color:#24324F;">${subjectLine}</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:0 36px;">
              <div style="border-top:1px solid #E1E5EE;font-size:0;line-height:0;">&nbsp;</div>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 36px 14px;">
              ${sectionHeading("一、客户信息", "Client Information")}
            </td>
          </tr>
          <tr>
            <td style="padding:0 36px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #D9DFEA;border-collapse:collapse;">${rows}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 36px 14px;">
              ${sectionHeading("二、询盘内容", "Inquiry")}
            </td>
          </tr>
          <tr>
            <td style="padding:0 36px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#E9E9E9" style="background:#E9E9E9;">
                <tr>
                  <td bgcolor="#E9E9E9" style="background:#E9E9E9;padding:18px 20px;">
                    <div style="font-size:13px;color:#8A8A8A;margin-bottom:10px;">客户原文，原样保留</div>
                    <div style="font-size:16px;color:#4A4A4A;line-height:1.75;white-space:pre-wrap;word-break:break-word;">${escapeHtml(message)}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 36px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td height="4" bgcolor="${navy}" style="background:${navy};height:4px;line-height:4px;font-size:0;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 36px 32px;text-align:center;font-size:15px;color:#333333;line-height:1.6;">
              请及时在 24 小时内跟进，谢谢！ Please follow up within 24 hours.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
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
    const country = clean(data.country, 100);
    const message = clean(data.message ?? data.projectDetails, 5000);

    if (!name) return jsonResponse({ ok: false, error: "Name is required" }, 400, cors);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ ok: false, error: "A valid email is required" }, 400, cors);
    }
    if (!message) return jsonResponse({ ok: false, error: "Message is required" }, 400, cors);

    const submittedAt = formatSubmittedAt(new Date());
    const companyLabel = company || name;
    const countryLabel = country || "未填写";

    const lines = [
      `【新询盘】${companyLabel} - ${countryLabel} - ${submittedAt}`,
      "",
      "一、客户信息",
      `姓名 Name: ${name}`,
      `邮箱 Email: ${email}`,
      `电话 Phone: ${phone || "未填写"}`,
      `公司 Company: ${company || "未填写"}`,
      `国家 Country: ${country || "未填写"}`,
      "",
      "二、询盘内容",
      message,
      "",
      "请及时在 24 小时内跟进，谢谢！",
      "Please follow up within 24 hours.",
    ].join("\n");

    try {
      await env.EMAIL.send({
        to: env.CONTACT_TO,
        from: env.CONTACT_FROM,
        replyTo: email,
        subject: `【新询盘】${companyLabel} - ${countryLabel} - ${submittedAt}`,
        text: lines,
        html: buildEmailHtml({ name, email, company, phone, country, message, submittedAt }),
      });
    } catch (error) {
      console.error("send_email failed:", error);
      return jsonResponse({ ok: false, error: "Email delivery failed" }, 502, cors);
    }

    return jsonResponse({ ok: true }, 200, cors);
  },
};
