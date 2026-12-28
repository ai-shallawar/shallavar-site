const FILE = "/brochure/Shallavar-Brochure.pdf";
const SITE = "https://shallavar.com";
const TITLE = "Shallavar brochure: websites and mobile apps";
const ABOUT = "What we build, sample websites you can open, and our prices.";

/** The link the dashboard (shallavar-hq) puts in messages. A small page, not the PDF itself, because WhatsApp shows a picture only for pages. */
const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${TITLE}</title><meta name="description" content="${ABOUT}"><meta name="robots" content="noindex">
<meta property="og:type" content="website"><meta property="og:site_name" content="Shallavar"><meta property="og:title" content="${TITLE}"><meta property="og:description" content="${ABOUT}">
<meta property="og:url" content="${SITE}/brochure"><meta property="og:image" content="${SITE}/brochure/preview.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta http-equiv="refresh" content="0;url=${FILE}">
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:20px;padding:24px;box-sizing:border-box;background:#e3f2fe;color:#16325b;font:18px/1.5 system-ui,sans-serif;text-align:center}img{width:min(100%,560px);height:auto;border-radius:14px}a{background:#d9265a;color:#fff;font-weight:700;text-decoration:none;padding:14px 26px;border-radius:14px}</style></head>
<body><img src="/brochure/preview.jpg" width="1200" height="630" alt="Shallavar: bring an idea, launch a website or app"><a href="${FILE}">Open the brochure</a></body></html>`;

export const dynamic = "force-static";
export const GET = () => new Response(PAGE, { headers: { "content-type": "text/html; charset=utf-8" } });
