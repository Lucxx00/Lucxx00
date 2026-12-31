// What every picture of the profile shares: colours, letters, and the photographs a picture carries inside itself.
// GitHub shows an SVG as an image, so nothing outside the file can be loaded: photographs travel in it and words are drawn.
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
export const C = { night: "#0b0b0f", graphite: "#15161b", board: "#2f3138", bone: "#ece7e0", dim: "#b9b8c0", violet: "#7440f0", lilac: "#b6a2ff", copper: "#df8f5d", ink: "#17181c" };

export const data = (file) => `data:image/webp;base64,${fs.readFileSync(root + "source/" + file).toString("base64")}`;
export const icon = (name) => /<path d="([^"]+)"/.exec(fs.readFileSync(`${root}source/icons/${name}.svg`, "utf8"))[1];
export const text = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const letters = JSON.parse(fs.readFileSync(root + "source/fonts/letters.json", "utf8"));
/**
 * Words as drawings. A font inside a picture sometimes arrives after the picture, and the words are missing: outlines are always there.
 * "sign" is League Spartan, for the signs; "text" is Albert Sans, for everything that is read. `end` and `middle` say where x is.
 */
export function say(words, { x, y, size, fill, font = "text", anchor = "start" }) {
  const { upm, glyphs, kern } = letters[font], k = size / upm, r = (n) => +n.toFixed(4);
  let at = 0, was = "", out = "";
  for (const c of words) {
    if (!glyphs[c]) throw new Error(`There is no "${c}" among the letters`);
    at += kern[was + c] ?? 0;
    if (glyphs[c][1]) out += `<path transform="translate(${Math.round(at)})" d="${glyphs[c][1]}"/>`;
    at += glyphs[c][0];
    was = c;
  }
  const from = x - { start: 0, middle: 0.5, end: 1 }[anchor] * at * k;
  return `<g transform="translate(${+from.toFixed(2)} ${y}) scale(${r(k)} ${r(-k)})" fill="${fill}">${out}</g>`;
}
/** How long they are, in the same units as x. */
export const long = (words, size, font = "text") => { const { upm, glyphs, kern } = letters[font]; return ([...words].reduce((n, c, i, a) => n + glyphs[c][0] + (kern[(a[i - 1] ?? "") + c] ?? 0), 0) * size) / upm; };

export function write(name, svg) {
  const file = root + "assets/" + name, next = svg.replace(/\n\s*/g, "") + "\n";
  fs.mkdirSync(file.slice(0, file.lastIndexOf("/")), { recursive: true });
  if (fs.existsSync(file) && fs.readFileSync(file, "utf8") === next) return console.log(`${name}: as it was`);
  fs.writeFileSync(file, next);
  console.log(`${name}: ${Math.round(next.length / 1024)} KB`);
}
