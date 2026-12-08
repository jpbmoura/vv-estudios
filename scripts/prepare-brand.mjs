// Gera os assets da nova identidade em public/brand/ a partir dos originais do estúdio.
// Uso: node scripts/prepare-brand.mjs
//
// Os originais (VV-logos/ e VV-imagens-da-marca/) ficam fora do git: peça-os no Drive da marca.
import { copyFile, mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC_IMG = "VV-imagens-da-marca";
const SRC_LOGO = "VV-logos";
const OUT = "public/brand";

async function ensure(dir) {
  await mkdir(dir, { recursive: true });
}

async function pngs(dir) {
  return (await readdir(dir)).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort();
}

/** Converte para WebP limitando a largura; mantém o alfa. */
async function toWebp(from, to, { width, quality = 82 } = {}) {
  const img = sharp(from);
  const meta = await img.metadata();
  const pipeline = width && meta.width > width ? img.resize({ width }) : img;
  const info = await pipeline.webp({ quality, alphaQuality: 90, effort: 6 }).toFile(to);
  return info;
}

// 1. Logos: só as variantes de tinta (fundo transparente) e o monograma
await ensure(`${OUT}/logos`);
for (const f of await readdir(`${SRC_LOGO}/SVG`)) {
  if (/-(vinho|creme)\.svg$/.test(f) && !f.includes("fundo")) {
    await copyFile(`${SRC_LOGO}/SVG/${f}`, `${OUT}/logos/${f.replace(/^VV-/, "")}`);
    console.log(`logos/${f}`);
  }
}

// Logo em PNG para os dados estruturados (o Google não aceita SVG ali)
{
  const info = await sharp(`${SRC_LOGO}/PNG/VV-logo-escada-vinho.png`)
    .resize({ width: 600, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(`${OUT}/logos/logo-escada-vinho.png`);
  console.log(`logos/logo-escada-vinho.png ${info.width}x${info.height}`);
}

// 2. Favicons (convenção de arquivos do App Router)
await copyFile(`${SRC_LOGO}/Favicon/VV-favicon-512.png`, "src/app/icon.png");
await copyFile(`${SRC_LOGO}/Favicon/VV-favicon-180.png`, "src/app/apple-icon.png");
// favicon.ico (16 e 32px) para quem ainda pede /favicon.ico: ICO com PNGs embutidos (RGBA,
// que é o que o Next aceita)
{
  const tamanhos = [16, 32];
  const pngs = await Promise.all(
    tamanhos.map((t) => sharp(`${SRC_LOGO}/Favicon/VV-favicon-32.png`).resize(t, t).ensureAlpha().png().toBuffer()),
  );
  const cabecalho = Buffer.alloc(6);
  cabecalho.writeUInt16LE(0, 0);
  cabecalho.writeUInt16LE(1, 2); // tipo: ícone
  cabecalho.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entradas = pngs.map((png, i) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(tamanhos[i], 0);
    e.writeUInt8(tamanhos[i], 1);
    e.writeUInt8(0, 2); // sem paleta
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4); // planos
    e.writeUInt16LE(32, 6); // bits por pixel
    e.writeUInt32LE(png.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += png.length;
    return e;
  });
  await writeFile("src/app/favicon.ico", Buffer.concat([cabecalho, ...entradas, ...pngs]));
}
console.log("icon.png, apple-icon.png, favicon.ico");

// 3. Recortes, adesivos, fotos, fitas, texturas
const groups = [
  { dir: "recortes", width: 900 },
  { dir: "adesivos", width: 900 },
  { dir: "fotos", width: 1200 },
  { dir: "fitas", width: 900 },
  { dir: "texturas", width: 700 },
];
for (const { dir, width } of groups) {
  await ensure(`${OUT}/${dir}`);
  for (const f of await pngs(`${SRC_IMG}/${dir}`)) {
    const name = f.replace(/^VV-/, "").replace(/\.(png|jpe?g)$/i, ".webp");
    const info = await toWebp(path.join(SRC_IMG, dir, f), `${OUT}/${dir}/${name}`, { width });
    console.log(`${dir}/${name} ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)}KB`);
  }
}

// 4. Papel amassado, no tamanho máximo do original (1920px): menor que isso ele pixeliza
//    quando esticado em blocos largos e telas retina.
// O original é escuro (média 54%) e de pouco contraste: em multiply, apagaria a cor sem
// mostrar as dobras. Primeiro estica o contraste (normalise), depois clareia para ~89% de
// média com as dobras bem marcadas; os brilhos estouram no branco e não pesam na cor.
async function papelTratado(largura, altura) {
  const base = await sharp(`${SRC_IMG}/papel/VV-papel-amassado.jpg`)
    .resize(largura, altura, { fit: "cover" })
    .grayscale()
    .normalise({ lower: 2, upper: 99 })
    .toBuffer();
  return sharp(base).linear(0.28, 205);
}
await ensure(`${OUT}/papel`);
{
  // Ladrilho vertical sem emenda: o papel e, embaixo, ele mesmo espelhado. O CSS escala pela
  // largura e repete na vertical, então blocos altos nunca esticam a textura além do original.
  const papel = await (await papelTratado(1920, 1281)).toBuffer();
  const espelhado = await sharp(papel).flip().toBuffer();
  const info = await sharp({ create: { width: 1920, height: 2562, channels: 3, background: "#fff" } })
    .composite([
      { input: papel, top: 0, left: 0 },
      { input: espelhado, top: 1281, left: 0 },
    ])
    .grayscale()
    .webp({ quality: 76, effort: 6 })
    .toFile(`${OUT}/papel/papel-amassado.webp`);
  console.log(`papel/papel-amassado.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)}KB`);
}

// 5. Imagem de compartilhamento (Open Graph), como a capa do brandbook:
//    papel rosa, etiqueta creme com o logo colada por fita azul, e o Davi fazendo chiclete
{
  const W = 1200;
  const H = 630;
  const papel = await (await papelTratado(W, H)).toBuffer();
  const logo = await sharp(`${SRC_LOGO}/SVG/VV-logo-escada-vinho.svg`, { density: 300 }).resize({ width: 420 }).png().toBuffer();
  const logoMeta = await sharp(logo).metadata();
  const pad = 36;
  const etiqueta = await sharp({
    create: { width: logoMeta.width + pad * 2, height: logoMeta.height + pad * 2, channels: 4, background: "#e4ded3" },
  })
    .composite([{ input: logo, left: pad, top: pad }])
    .png()
    .toBuffer();
  const etiquetaGirada = await sharp(etiqueta).rotate(-2, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const fita = await sharp(`${SRC_IMG}/fitas/VV-fita-azul-01.png`).resize({ width: 640 }).rotate(-14, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const davi = await sharp(`${SRC_IMG}/recortes/VV-recorte-04.png`).resize({ height: 600 }).rotate(4, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();

  await sharp({ create: { width: W, height: H, channels: 3, background: "#ff8ae6" } })
    .composite([
      { input: papel, blend: "multiply" },
      { input: fita, left: 40, top: 150 },
      { input: etiquetaGirada, left: 110, top: 160 },
      { input: davi, left: 790, top: 50 },
    ])
    .jpeg({ quality: 86 })
    .toFile(`${OUT}/og.jpg`);
  console.log("og.jpg");
}
