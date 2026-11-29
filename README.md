# Amoor website


## Added in this version
- Mobile menu polish (aligned, cleaner submenus)
- Footer credit: "Developed by INFLUXYN" (links to https://influxyn.online/)
- Chat assistant, bottom-left (`assets/js/assistant.js`)
- WhatsApp button and scroll-to-top button, bottom-right (`assets/js/widgets.js`)
- Smooth scroll animations and counters (`assets/js/motion.js`, styles at the end of `assets/css/style.css`)
- Site files: `site.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `_headers`, `_redirects`, `robots.txt`, `llms.txt`


## Chat assistant
Works with no server and no API key: it answers from the site's own pages (services, booking, quotes, contact), runs a guided booking flow (service, date, name, phone, notes) and hands the summary to WhatsApp or email. To change answers, edit the INTENTS list and DIV text in `assistant.js`.

Optional real AI: host your own small endpoint that accepts `POST {message, history}` and returns `{"reply": "..."}` (call an LLM API server-side so the key stays secret), then add before the scripts: `<script>window.AMOOR_CONFIG={chatEndpoint:'https://your-endpoint'}</script>`. If it fails or times out the built-in answers are used.


