// Regenerate with: npm run banner
import { writeFile } from "node:fs/promises";
import { render, renderAnimation } from "takumi-js";

const WIDTH = 1280;
const HEIGHT = 400;
const LOOP = 4800;
const ROWS = [100, 200, 300];
const HUB_Y = ROWS[1];
const clients = ["Web", "Mobile", "Desktop"];
const services = ["Database", "Storage", "Realtime"];
// x edges: client box | elbow | hub box | elbow | service box
const X = { client: 664, clientEnd: 800, in: 838, hub: 876, hubEnd: 1016, out: 1054, service: 1092, serviceEnd: 1228 };

const box = (x, y, w, h, style, content = "") =>
  `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${style}">${content}</div>`;
const wire = (x1, y1, x2, y2) =>
  box(Math.min(x1, x2) - 1, Math.min(y1, y2) - 1, Math.abs(x2 - x1) + 2, Math.abs(y2 - y1) + 2, "background-color:#1F5878");

const node = (x, y, label, animation) =>
  box(x, y - 29, 136, 58,
    `display:flex;align-items:center;justify-content:center;border-radius:12px;border:2px solid #2B6E93;background-color:#0B3352;color:#E6F7FC;font-size:23px;font-weight:600;animation:${animation} ${LOOP}ms linear infinite`,
    label);

// Request i leaves client i, crosses the API and lands on service i. Requests run one after another.
const slot = 100 / ROWS.length;
const pct = (n) => `${n.toFixed(2)}%`;
const packets = ROWS.map((y, i) => {
  const points = [
    [X.clientEnd, y], [X.in, y], [X.in, HUB_Y], [X.out, HUB_Y], [X.out, y], [X.service, y],
  ];
  const lengths = points.map(([x, py], k) => (k ? Math.abs(x - points[k - 1][0]) + Math.abs(py - points[k - 1][1]) : 0));
  const total = lengths.reduce((a, b) => a + b);
  const start = i * slot + 2;
  const travel = slot - 8;
  let walked = 0;
  const steps = points.map(([x, py], k) => {
    walked += lengths[k];
    return `${pct(start + (travel * walked) / total)} { opacity:1; transform:translate(${x - 8}px,${py - 8}px) }`;
  });
  const [first, last] = [points[0], points.at(-1)].map(([x, py]) => `transform:translate(${x - 8}px,${py - 8}px)`);
  const end = start + travel;
  const idle = "border-color:#2B6E93;background-color:#0B3352";
  const lit = "border-color:#67E8F9;background-color:#0E5F7E";
  return {
    css: `
      @keyframes packet${i} { 0%, ${pct(start - 0.01)} { opacity:0; ${first} } ${steps.join(" ")} ${pct(end + 0.01)}, 100% { opacity:0; ${last} } }
      @keyframes client${i} { 0%, ${pct(start - 2)} { ${idle} } ${pct(start)} { ${lit} } ${pct(start + 8)}, 100% { ${idle} } }
      @keyframes service${i} { 0%, ${pct(end - 0.5)} { ${idle} } ${pct(end + 0.5)} { ${lit} } ${pct(end + 5.9)}, 100% { ${idle} } }`,
    html: box(0, 0, 16, 16, `border-radius:8px;background-color:#67E8F9;opacity:0;animation:packet${i} ${LOOP}ms linear infinite`),
  };
});

const banner = `
<div style="display:flex;position:relative;width:100%;height:100%;overflow:hidden;background-color:#07253D">
  <style>${packets.map((p) => p.css).join("")}</style>
  <div style="position:absolute;left:56px;top:0;height:100%;display:flex;flex-direction:column;justify-content:center">
    <div style="font-size:92px;font-weight:800;letter-spacing:-3px;line-height:1;color:#FFFFFF">Luis Garrido</div>
    <div style="margin-top:22px;font-size:31px;font-weight:600;color:#67E8F9">Software &amp; Infrastructure Engineer</div>
  </div>
  ${ROWS.map((y) => wire(X.clientEnd, y, X.in, y) + wire(X.out, y, X.service, y)).join("")}
  ${wire(X.in, ROWS[0], X.in, ROWS[2])}${wire(X.out, ROWS[0], X.out, ROWS[2])}
  ${wire(X.in, HUB_Y, X.hub, HUB_Y)}${wire(X.hubEnd, HUB_Y, X.out, HUB_Y)}
  ${packets.map((p) => p.html).join("")}
  ${box(X.hub, HUB_Y - 70, X.hubEnd - X.hub, 140,
    "display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:20px;background-color:#06B6D4;color:#04202F",
    '<div style="font-size:42px;font-weight:800;line-height:1">API</div><div style="margin-top:8px;font-size:19px;font-weight:600">on the edge</div>')}
  ${clients.map((label, i) => node(X.client, ROWS[i], label, `client${i}`)).join("")}
  ${services.map((label, i) => node(X.service, ROWS[i], label, `service${i}`)).join("")}
</div>`;

const size = { width: WIDTH, height: HEIGHT };
const save = async (name, image) => {
  await writeFile(new URL(name, import.meta.url), image);
  console.log(`${name}: ${(image.length / 1024).toFixed(0)} KB`);
};

await save("banner.webp", await renderAnimation({ ...size, fps: 25, format: "webp", quality: 90, scenes: [{ node: banner, durationMs: LOOP }] }));
// Still version for visitors who prefer reduced motion.
await save("banner-still.png", await render(banner, { ...size, format: "png", timeMs: 0 }));
