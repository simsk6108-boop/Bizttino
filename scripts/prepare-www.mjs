import { cp, mkdir, rm } from "node:fs/promises";

await rm("www", { recursive: true, force: true });
await mkdir("www", { recursive: true });
for (const f of ["index.html", "styles.css", "background.css", "manifest.json", "sw.js", "icon-180.png", "icon-512.png"]) {
  await cp(`app/${f}`, `www/${f}`);
}
console.log("www prepared for Capacitor");
