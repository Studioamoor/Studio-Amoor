# Amoor website

Static site. Deploy the contents of this folder to the website root (Netlify or Cloudflare Pages read `_headers` and `_redirects` automatically).

## Loading screen
Shows on every fresh visit (typed URL, search, external link) and on refresh. It is skipped when moving between pages inside the site. Logic: the first inline script in each page `<head>`.

## Added in this version
- Mobile menu polish (aligned, cleaner submenus)
- Footer credit: "Developed by INFLUXYN" (links to https://influxyn.online/)
- Chat assistant, bottom-left (`assets/js/assistant.js`)
- WhatsApp button and scroll-to-top button, bottom-right (`assets/js/widgets.js`)
- Smooth scroll animations and counters (`assets/js/motion.js`, styles at the end of `assets/css/style.css`)
- Site files: `site.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `_headers`, `_redirects`, `robots.txt`, `llms.txt`

## Before launch: set your real contact details
Open `assets/js/widgets.js` and edit the three lines under "EDIT HERE" (WhatsApp number in international format without +, email, phone label). The chat and the WhatsApp button both use them. The enquiry forms use `data-wa` and `data-mail` on each page's form; those still hold the placeholder `94000000000` and need the same number.

## Chat assistant
Works with no server and no API key: it answers from the site's own pages (services, booking, quotes, contact), runs a guided booking flow (service, date, name, phone, notes) and hands the summary to WhatsApp or email. To change answers, edit the INTENTS list and DIV text in `assistant.js`.

Optional real AI: host your own small endpoint that accepts `POST {message, history}` and returns `{"reply": "..."}` (call an LLM API server-side so the key stays secret), then add before the scripts: `<script>window.AMOOR_CONFIG={chatEndpoint:'https://your-endpoint'}</script>`. If it fails or times out the built-in answers are used.

## Motion
Respects "reduce motion" settings: animations switch off automatically for visitors who ask for that.
