// The stands of the projects, the bench with the tools and the plates to press. Change the words here, then: node scripts/stands.mjs
import { C, data, icon, long, say, text, write } from "./world.mjs";

const STANDS = [
  { id: "repryx", short: "Workout app", name: "REPRYX", state: "In development", lines: ["A workout app.", "Coming to iPhone and Android."] },
  { id: "sitolab", short: "Web studio", lift: 35, name: "SitoLab", state: "Online", lines: ["Websites and web services,", "made by Sergio and Luca."] },
  { id: "arqen", short: "Personal assistant", name: "ARQEN", state: "In development", lines: ["An assistant that runs on your own", "computer and asks before it acts."] },
  { id: "turni", short: "Shifts for guards", lift: 17, name: "Turni GPG", state: "In development", lines: ["A shift app for Italy's private", "security guards. It works offline too."] },
  { id: "iosbridge", short: "AI on a real iPhone", name: "iOS Bridge MCP", state: "In development", lines: ["It lets an AI agent use a real iPhone", "while you watch. Coming to GitHub."] },
  { id: "devbridge", short: "Two PCs, one job", lift: 16, name: "DevBridge", state: "Being designed", lines: ["Leave your work on one computer,", "pick it up on the other."] },
  { id: "iolandino", short: "Photos and stories", name: "Iolandino", state: "Online", client: true, lines: ["A website of photographs,", "stories and reflections."] },
  { id: "fsh", short: "Barber shop site", name: "FSH Barber Shop", state: "Online", client: true, lines: ["A website for a barber shop", "in Latina, Italy."] }
];
const LAMP = { Online: C.lilac, "In development": C.copper, "Being designed": C.dim };

/** A handle, as on every drawer of the hall. */
const handle = (x, y, w, k = 1) => `<rect x="${x + 2}" y="${y + 5 * k}" width="${w}" height="${7 * k}" rx="${2.5 * k}" fill="#000" opacity=".45"/><rect x="${x}" y="${y}" width="${w}" height="${8 * k}" rx="${2.5 * k}" fill="#a9623a"/><rect x="${x}" y="${y}" width="${w}" height="${5 * k}" rx="${2.5 * k}" fill="${C.copper}"/><rect x="${x + 3}" y="${y + 1.1 * k}" width="${w - 6}" height="${1.1 * k}" rx=".5" fill="#ffd0ab" opacity=".7"/>`;

/** One picture for every width: it looks at the room it has been given, so on a phone the name grows and the small print goes. */
function stand({ id, name, short, state, lines, client, lift = client ? 57 : 42 }, i) {
  const W = 423, H = 330, x = i % 2 ? 10 : 0, y = 5, w = W - 10, h = H - 10, big = Math.min(44, (380 * 44) / long(name, 44, "sign")), lamp = client ? C.violet : LAMP[state];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${text(`${name}. ${state}. ${lines.join(" ")}`)}">
  <style>.small{display:none}.lamp{animation:lamp 4s ease-in-out infinite}@keyframes lamp{50%{opacity:.35}}
  @media (max-width:300px){.wide{display:none}.small{display:inline}}
  @media (prefers-reduced-motion:reduce){.lamp{animation:none}}</style>
  <defs><clipPath id="c"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/></clipPath>
  <linearGradient id="f" x2="0" y2="1"><stop stop-color="#363742"/><stop offset="1" stop-color="#24252d"/></linearGradient>
  <linearGradient id="s" x2="0" y2="1"><stop stop-color="${client ? "#f4efe8" : "#24252d"}"/><stop offset="1" stop-color="${client ? "#ddd6cc" : C.graphite}"/></linearGradient>
  <linearGradient id="g" x2="0" y2="1"><stop stop-color="#000" stop-opacity=".6"/><stop offset=".22" stop-color="#000" stop-opacity="0"/><stop offset=".82" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs>
  <g clip-path="url(#c)"><rect width="${W}" height="${H}" fill="${C.night}"/>
  <image href="${data(`pictures/${id}.webp`)}" x="${x}" y="${lift}" width="${w}" height="258" preserveAspectRatio="xMidY${client ? "Min" : "Mid"} slice"/>
  <rect x="${x}" y="57" width="${w}" height="196" fill="url(#g)"/>
  <rect x="${x}" y="${y}" width="${w}" height="52" fill="url(#s)"/><rect x="${x}" y="55.5" width="${w}" height="2.5" fill="${C.copper}"/>
  <g class="wide">${say(name, { x: x + 15, y: 41, size: 27, font: "sign", fill: client ? C.ink : C.bone })}${say(state, { x: x + w - 15, y: 37, size: 13, anchor: "end", fill: client ? "#4a4950" : C.dim })}
  <circle class="lamp" cx="${(x + w - 27 - long(state, 13)).toFixed(1)}" cy="32.5" r="4" fill="${lamp}"/></g>
  <g class="small">${say(name, { x: x + 14, y: 31 + big * 0.33, size: big, font: "sign", fill: client ? C.ink : C.bone })}</g>
  <rect x="${x}" y="253" width="${w}" height="72" fill="url(#f)"/><rect x="${x}" y="253" width="${w}" height="1.5" fill="#5a5b68"/>
  <g class="wide">${lines.map((l, i) => say(l, { x: x + 15, y: 283 + i * 21, size: 15, fill: C.bone })).join("")}${handle(x + w - 85, 285, 66)}</g>
  <g class="small"><rect x="${x}" y="210" width="${w}" height="115" fill="url(#f)"/><rect x="${x}" y="210" width="${w}" height="2.5" fill="#5a5b68"/>${say(short, { x: x + 15, y: 257, size: 38, fill: C.bone })}<circle class="lamp" cx="${x + 24}" cy="292" r="8.5" fill="${lamp}"/>${say(state, { x: x + 43, y: 302, size: 30, fill: C.dim })}</g>
  </g></svg>`;
}

const TOOLS = [
  ["TypeScript", "typescript"], ["JavaScript", "javascript"], ["Python", "python"], ["C++", "cplusplus"], ["C#", null], ["Shopify Liquid", "shopify"],
  ["React", "react"], ["Next.js", "nextdotjs"], ["React Native", "react"], ["Expo", "expo"], ["Tailwind CSS", "tailwindcss"], ["Three.js", "threedotjs"],
  ["Node.js", "nodedotjs"], ["PostgreSQL", "postgresql"], ["SQLite", "sqlite"], ["Redis", "redis"], ["Docker", "docker"], ["Cloudflare", "cloudflare"],
  ["MCP", "modelcontextprotocol"], ["Ollama", "ollama"], ["Blender", "blender"], ["Vite", "vite"], ["Git", "git"], ["Linux", "linux"]
];

/** A cabinet of small drawers, each with its label. */
function bench(cols) {
  const w = cols === 6 ? 141 : 154, h = cols === 6 ? 82 : 92, W = w * cols, rows = TOOLS.length / cols, H = h * rows + 14, big = cols === 6 ? 1 : 1.12;
  const cells = TOOLS.map(([name, file], i) => {
    const x = (i % cols) * w, y = 7 + Math.floor(i / cols) * h, tone = [0, 0.05, 0.02, 0.08, 0.03][(i * 7) % 5], size = 13 * big * (name.length > 12 ? 0.93 : 1);
    const mark = file ? `<path transform="translate(${x + 19} ${y + 19 * big}) scale(${0.7 * big})" d="${icon(file)}" fill="${C.ink}"/>` : `<rect x="${x + 19}" y="${y + 19 * big}" width="${17 * big}" height="${17 * big}" rx="2" fill="${C.ink}"/>${say(name, { x: x + 19 + 8.5 * big, y: y + 32 * big, size: 12.5 * big, font: "sign", anchor: "middle", fill: C.bone })}`;
    return `<rect x="${x + 5}" y="${y + 3}" width="${w - 10}" height="${h - 6}" rx="4" fill="url(#f)"/><rect x="${x + 5}" y="${y + 3}" width="${w - 10}" height="${h - 6}" rx="4" fill="#fff" opacity="${tone}"/><rect x="${x + 7}" y="${y + 3.6}" width="${w - 14}" height="1.2" fill="#6a6b78"/>
    <rect x="${x + 11}" y="${y + 12 * big}" width="${w - 22}" height="${31 * big}" rx="3" fill="${C.copper}"/><rect x="${x + 12.5}" y="${y + 13.5 * big}" width="${w - 25}" height="${28 * big}" rx="2" fill="${C.bone}"/>${mark}
    ${say(name, { x: x + 19 + 23 * big, y: y + 32 * big, size, fill: C.ink })}${handle(x + w / 2 - 21, y + 56 * big, 42, 0.9)}`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${text(TOOLS.map((t) => t[0]).join(", "))}">
  <defs><linearGradient id="f" x2="0" y2="1"><stop stop-color="#363742"/><stop offset="1" stop-color="#212229"/></linearGradient></defs><rect width="${W}" height="${H}" rx="9" fill="${C.night}"/>${cells}</svg>`;
}

/** Plates to press. The copper one is the way in. */
const plate = (words, main) => {
  const w = Math.round(long(words, 16) + 44), h = 44;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${text(words)}">
  <defs><linearGradient id="p" x2="0" y2="1"><stop stop-color="${main ? "#eea677" : "#363742"}"/><stop offset="1" stop-color="${main ? "#d3804d" : "#212229"}"/></linearGradient></defs>
  <rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="8" fill="url(#p)" stroke="${main ? "#f6bf98" : "#5a5b68"}"/>
  ${say(words, { x: w / 2, y: 27.5, size: 16, anchor: "middle", fill: main ? C.ink : C.bone })}</svg>`;
};

STANDS.forEach((s, i) => write(`stands/${s.id}.svg`, stand(s, i)));
write("tools.svg", bench(6));
write("tools-phone.svg", bench(3));
write("plates/hub.svg", plate("Enter the hub", true));
write("plates/site.svg", plate("Read the site"));
write("plates/mail.svg", plate("Write to me"));
