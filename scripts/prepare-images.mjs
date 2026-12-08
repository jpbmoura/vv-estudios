// Prepara as imagens baixadas por fetch-assets.mjs.
// Uso: node scripts/prepare-images.mjs
import sharp from "sharp";

// Synergy: logo quase quadrado; estende em cima e embaixo repetindo a borda
//    para caber no quadro 4:5 dos professores sem faixas.
const synergy = await sharp("public/images/synergy.jpg")
  .extend({ top: 108, bottom: 108, extendWith: "copy" })
  .jpeg({ quality: 90 })
  .toFile("public/images/synergy-4x5.jpg");
console.log(`synergy-4x5.jpg ${synergy.width}x${synergy.height}`);
