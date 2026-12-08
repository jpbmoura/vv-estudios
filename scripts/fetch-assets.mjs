// Baixa as fotos reais (fachada e professores) do site antigo no Webnode, em resolução máxima.
// As imagens da marca vêm de scripts/prepare-brand.mjs.
// Uso: node scripts/fetch-assets.mjs
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const CDN = "https://d59b3f773b.clvaw-cdnwnd.com/7ee1c8aac2b7bf7350e1cadc3f5975f9";
const OUT = path.join(process.cwd(), "public/images");

const assets = {
  "fachada.png": "200000105-de3fede401/IMG_0323.png",
  "fernanda.jpg": "200000095-870098700a/WhatsApp%20Image%202026-09-21%20at%2019.35.46.jpeg",
  "colby.jpg": "200000097-86be486be7/WhatsApp%20Image%202026-09-21%20at%2019.35.45%20%281%29.jpeg",
  "synergy.jpg": "200000099-b8bc3b8bc5/WhatsApp%20Image%202026-09-21%20at%2019.35.45.jpeg",
};

await mkdir(OUT, { recursive: true });

for (const [name, file] of Object.entries(assets)) {
  const res = await fetch(`${CDN}/${file}?ph=d59b3f773b`);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(path.join(OUT, name), buf);
  console.log(`${name}  ${(buf.length / 1024).toFixed(0)} KB`);
}
