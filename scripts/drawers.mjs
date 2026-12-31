// A wall with a drawer for every day of the last year. The days with work on GitHub are open, and he walks past them.
//   GITHUB_TOKEN=... node scripts/drawers.mjs <login>        it reads what anybody can see on the profile: a number for each day, nothing else
//   node scripts/drawers.mjs --days days.json                the same, from a file: [{ "date": "2026-01-31", "count": 2 }, ...]
import fs from "node:fs";
import { C, data, say, write } from "./world.mjs";

async function read(login) {
  const query = "query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}";
  const answer = await fetch("https://api.github.com/graphql", { method: "POST", headers: { Authorization: `bearer ${process.env.GITHUB_TOKEN}`, "Content-Type": "application/json", "User-Agent": "profile-drawers" }, body: JSON.stringify({ query, variables: { login } }) });
  const body = await answer.json();
  if (!answer.ok || body.errors || !body.data?.user) throw new Error(`GitHub said ${answer.status}: ${JSON.stringify(body.errors ?? body.message ?? body)}`);
  return body.data.user.contributionsCollection.contributionCalendar.weeks.flatMap((w) => w.contributionDays).map((d) => ({ date: d.date, count: d.contributionCount }));
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** What is lit inside: one thing done, a few, many, a day to remember. */
const LIGHT = [C.violet, "#9468ff", C.lilac, "#ffdcc0"];
const level = (n) => (n >= 12 ? 3 : n >= 6 ? 2 : n >= 2 ? 1 : 0);

export function wall(days, weeks) {
  const P = 15.4, D = 13.2, side = 15, W = Math.round(weeks * P + side * 2), top = 34, foot = top + 7 * P, H = 236, ground = 216;
  const first = new Date(`${days[0].date}T00:00:00Z`).getUTCDay(), placed = days.map((d, i) => ({ ...d, col: Math.floor((i + first) / 7), row: (i + first) % 7 }));
  const skip = placed.at(-1).col + 1 - weeks, seen = placed.map((d) => ({ ...d, col: d.col - skip })).filter((d) => d.col >= 0);
  const at = (d) => [side + d.col * P + (P - D) / 2, top + d.row * P], r = (n) => +n.toFixed(1);
  // he is 104 high and takes 118 a second, the pace his legs were filmed at
  const TALL = 104, WIDE = TALL * 0.8, SPEED = 118, from = -WIDE, way = W + WIDE * 2, walk = way / SPEED, loop = walk + 1.6, began = 1.7;
  let shut = "", knobs = "", labels = "", last = -9;
  for (const d of seen) if (!d.count) { const [x, y] = at(d); shut += `M${r(x)} ${r(y)}h${D}v${D}h-${D}z`; knobs += `M${r(x + 4)} ${r(y + 7.4)}h5.2`; }
  for (const d of seen) { const m = +d.date.slice(5, 7) - 1, day = +d.date.slice(8); if (day <= 7 && d.row === 0 && d.col - last > 2 && d.col < weeks - 1) { labels += say(MONTHS[m], { x: r(side + d.col * P + 1), y: 23, size: 12, fill: C.dim }); last = d.col; } }
  const cols = Map.groupBy(seen.filter((d) => d.count), (d) => d.col);
  const open = [...cols].map(([col, list]) => {
    const pass = (side + (col + 0.5) * P - from - WIDE / 2) / SPEED - began;
    return `<g class="o" style="animation-delay:${r(pass)}s">${list.map((d) => { const [x, y] = at(d); return `<use href="#o${level(d.count)}" x="${r(x)}" y="${r(y)}"/>`; }).join("")}</g>`;
  }).join("");
  const drawer = (light, i) => `<g id="o${i}"><circle cx="${D / 2}" cy="4" r="15" fill="url(#h${i})"/><rect width="${D}" height="${D}" fill="#050507"/><rect x="1" y="1" width="${D - 2}" height="6" fill="${light}"/><rect x="1" y="1" width="${D - 2}" height="2" fill="#fff" opacity=".35"/>
    <path d="M0 5.5h${D}l1.6 2.2v9.3h-${D + 3.2}v-9.3z" fill="#000" opacity=".5"/><rect x="-1.4" y="5.6" width="${D + 2.8}" height="10" rx="1" fill="#474855"/><rect x="-1.4" y="5.6" width="${D + 2.8}" height="1.1" fill="#8b8c9b"/><rect x="3" y="9.8" width="7.2" height="2.6" rx="1.1" fill="${C.copper}"/></g>`;
  const him = (extra) => `<svg x="0" y="${ground - TALL + 5}" width="${WIDE}" height="${TALL}" viewBox="0 0 192 240"${extra}><use href="#w" class="legs"/></svg>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="A wall of small drawers, one for each day. The days with work on GitHub are open and lit.">
  <style>.legs{animation:legs .767s steps(12) infinite}@keyframes legs{to{transform:translateX(-2304px)}}
  .him{transform:translateX(${from}px);animation:him ${r(loop)}s linear -${began}s infinite}@keyframes him{${r((walk / loop) * 100)}%,to{transform:translateX(${r(from + way)}px)}}
  .o{animation:o ${r(loop)}s ease-out infinite}@keyframes o{0%,14%,to{filter:none;transform:none}3%{filter:brightness(1.7);transform:translateY(2.5px)}}
  @media (prefers-reduced-motion:reduce){.legs,.o,.him{animation:none}.him{transform:translateX(${r(W * 0.42)}px)}}</style>
  <defs><image id="w" href="${data("pictures/walker.webp")}" width="2304" height="240"/>${LIGHT.map((light, i) => `<radialGradient id="h${i}"><stop stop-color="${light}" stop-opacity="${0.4 + i * 0.08}"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>`).join("")}${LIGHT.map(drawer).join("")}
  <clipPath id="c"><rect width="${W}" height="${H}" rx="9"/></clipPath>
  <linearGradient id="b" x2="0" y2="1"><stop stop-color="#101116"/><stop offset="1" stop-color="#191a21"/></linearGradient>
  <linearGradient id="g" x2="0" y2="1"><stop stop-color="#1c1d25"/><stop offset="1" stop-color="#0d0d12"/></linearGradient>
  <linearGradient id="m" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="k"><rect y="${ground}" width="${W}" height="${H - ground}" fill="url(#m)"/></mask>
  <radialGradient id="l"><stop stop-color="#cbbcff" stop-opacity=".2"/><stop offset="1" stop-color="#cbbcff" stop-opacity="0"/></radialGradient></defs>
  <g clip-path="url(#c)"><rect width="${W}" height="${H}" fill="url(#b)"/>${labels}
  <path d="${shut}" fill="#2b2c37"/><path d="${knobs}" stroke="#8f5f40" stroke-width="1.6" stroke-linecap="round"/>${open}
  <rect y="${r(foot + 9)}" width="${W}" height="${r(ground - 14 - foot - 9)}" fill="#14151a"/><rect y="${r(foot + 9)}" width="${W}" height="1.5" fill="${C.copper}" opacity=".75"/>
  <rect y="${ground - 14}" width="${W}" height="${H - ground + 14}" fill="url(#g)"/><rect y="${ground - 15}" width="${W}" height="2" fill="${C.violet}"/><rect y="${ground - 21}" width="${W}" height="14" fill="${C.violet}" opacity=".14"/>
  <g class="him"><ellipse cx="${WIDE / 2}" cy="${foot - 30}" rx="130" ry="110" fill="url(#l)"/><ellipse cx="${WIDE / 2}" cy="${ground}" rx="32" ry="4" fill="#000" opacity=".55"/>${him("")}</g>
  <g mask="url(#k)"><g class="him"><g transform="translate(0 ${2 * ground}) scale(1 -1)">${him("")}</g></g></g>
  </g></svg>`;
}

const [first, file] = process.argv.slice(2);
if (!first) throw new Error("Whose drawers? node scripts/drawers.mjs <login>");
const days = first === "--days" ? JSON.parse(fs.readFileSync(file, "utf8")) : await read(first);
if (days.length < 364 || days.some((d, i) => i && Date.parse(d.date) - Date.parse(days[i - 1].date) !== 864e5)) throw new Error(`${days.length} days, or some are missing: better the wall of yesterday than half a wall.`);
write("drawers.svg", wall(days, 53));
write("drawers-phone.svg", wall(days, 26));
