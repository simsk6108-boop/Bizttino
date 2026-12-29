import sharp from "sharp";
import { mkdir, copyFile } from "node:fs/promises";

await mkdir("build", { recursive: true });
await sharp("assets/icon.svg").resize(512, 512).png().toFile("build/icon.png");
await sharp("assets/icon.svg").resize(512, 512).png().toFile("app/icon-512.png");
await sharp("assets/icon.svg").resize(180, 180).png().toFile("app/icon-180.png");
console.log("bizttino icons generated from assets/icon.svg");
