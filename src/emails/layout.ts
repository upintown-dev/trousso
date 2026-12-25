// HTML e-mail shell: table layout and inline styles for mail clients.
import { site, t, type Locale } from "../data/site";
import { localeMeta } from "../i18n/config";

// Same values as the colour tokens in src/styles/tokens.css: mail clients cannot read CSS variables.
export const colors = {
  ink: "#211838",
  muted: "#574d70",
  paper: "#f5f2ff",
  line: "#ddd6f2",
  primary: "#ff7a2b",
  onPrimary: "#211838",
};
// Mail clients cannot load the site's font: a common sans-serif stands in for it.
const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";

export const esc = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const multiline = (value: string) => esc(value).replace(/\r?\n/g, "<br>");

export function button(label: string, href: string, variant: "primary" | "light" = "primary") {
  const bg = variant === "primary" ? colors.primary : colors.paper;
  const fg = variant === "primary" ? colors.onPrimary : colors.ink;
  return `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 10px 0;padding:14px 22px;border-radius:10px;background:${bg};color:${fg};font-family:${font};font-size:15px;font-weight:600;line-height:1.2;text-decoration:none">${label}</a>`;
}

/** Label / value rows (values must already be escaped). */
export function details(rows: [string, string][]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 0;border-bottom:1px solid ${colors.line};width:130px;vertical-align:top;font-family:${font};font-size:14px;color:${colors.muted}">${label}</td><td style="padding:10px 0;border-bottom:1px solid ${colors.line};vertical-align:top;font-family:${font};font-size:15px;font-weight:600;color:${colors.ink}">${value}</td></tr>`,
    )
    .join("")}</table>`;
}

export const quote = (html: string) =>
  `<div style="margin-top:8px;padding:18px 20px;border-radius:12px;background:${colors.paper};font-family:${font};font-size:15px;line-height:1.6;color:${colors.ink}">${html}</div>`;

export const paragraph = (html: string) =>
  `<p style="margin:0 0 16px;font-family:${font};font-size:16px;line-height:1.6;color:${colors.muted}">${html}</p>`;

export function layout(o: { locale: Locale; preheader: string; title: string; body: string; note?: string }) {
  const base = import.meta.env.SITE;
  return `<!doctype html>
<html lang="${localeMeta[o.locale].htmlLang}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><title>${o.title}</title></head>
<body style="margin:0;padding:0;background:${colors.paper}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${o.preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${colors.paper}">
<tr><td align="center" style="padding:32px 12px">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:20px;overflow:hidden">
    <tr><td style="padding:28px 32px 8px;font-family:${font};font-size:20px;font-weight:700;color:${colors.ink}">${esc(site.name)}</td></tr>
    <tr><td style="padding:8px 32px 0"><h1 style="margin:0 0 16px;font-family:${font};font-size:26px;line-height:1.2;font-weight:700;color:${colors.ink}">${o.title}</h1></td></tr>
    <tr><td style="padding:0 32px 32px">${o.body}</td></tr>
    <tr><td style="padding:24px 32px;border-top:1px solid ${colors.line};font-family:${font};font-size:13px;line-height:1.6;color:${colors.muted}">
      <strong style="color:${colors.ink}">${esc(site.name)}</strong>, ${esc(t(site.tagline, o.locale))}<br>
      <a href="tel:${site.phone.e164}" style="color:${colors.ink};text-decoration:underline">${site.phone.display}</a>
      &nbsp;·&nbsp; <a href="${base}" style="color:${colors.ink};text-decoration:underline">${new URL(base).hostname}</a>
      ${o.note ? `<br><span style="font-size:12px">${o.note}</span>` : ""}
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}
