/**
 * Catálogo das imagens da marca (gerado em public/brand/ por scripts/prepare-brand.mjs).
 * Componentes referenciam pelo apelido, nunca pelo número do arquivo.
 * Recorte = estátua ao natural, fundo transparente. Adesivo = o mesmo recorte em retícula,
 * acessório em cor e borda branca de tesoura.
 */

export type Peca =
  | "chute-polaina"
  | "pernas-polaina"
  | "halter"
  | "david-chiclete"
  | "mao-munhequeira"
  | "maos-para-cima"
  | "chute-saia"
  | "torso"
  | "chapeu-coco"
  | "chapeu-coco-2"
  | "chute-vermelho"
  | "arabesque-vermelho"
  | "corrida"
  | "microfone"
  | "microfone-2"
  | "sapatilha"
  | "enquadramento"
  | "aplauso"
  | "munhequeiras-rosa"
  | "reverencia"
  | "reverencia-2"
  | "ponta"
  | "ponta-2"
  | "sapateado"
  | "sapateado-2"
  | "batuta"
  | "claquete"
  | "claquete-2"
  | "alongamento"
  | "alongamento-2";

type Img = { src: string; w: number; h: number };
type Entry = { alt: string; recorte: Img; adesivo: Img };

const r = (n: string, w: number, h: number): Img => ({ src: `/brand/recortes/recorte-${n}.webp`, w, h });
const a = (n: string, w: number, h: number): Img => ({ src: `/brand/adesivos/adesivo-${n}.webp`, w, h });

export const pecas: Record<Peca, Entry> = {
  "chute-polaina": { alt: "Estátua de mármore dando um chute alto, com polainas roxas e sapato de sapateado", recorte: r("01", 568, 1134), adesivo: a("05", 900, 1775) },
  "pernas-polaina": { alt: "Pernas de mármore em passo de dança, com polainas roxas", recorte: r("02", 593, 1047), adesivo: a("06", 900, 1566) },
  halter: { alt: "Braço de mármore levantando um halter, com munhequeira cinza", recorte: r("03", 673, 813), adesivo: a("07", 900, 1081) },
  "david-chiclete": { alt: "Busto de Davi fazendo uma bola de chiclete rosa", recorte: r("04", 548, 1078), adesivo: a("03", 900, 1751) },
  "mao-munhequeira": { alt: "Mão de mármore aberta com munhequeira branca", recorte: r("05", 628, 1008), adesivo: a("02", 900, 1433) },
  "maos-para-cima": { alt: "Torso de mármore com as duas mãos para cima, em jazz hands", recorte: r("06", 699, 1010), adesivo: a("04", 900, 1294) },
  "chute-saia": { alt: "Estátua de saia dando um chute vertical, com polainas roxas", recorte: r("07", 470, 1097), adesivo: a("08", 900, 2059) },
  torso: { alt: "Torso de mármore em close", recorte: r("08", 700, 1057), adesivo: a("01", 900, 1344) },
  "chapeu-coco": { alt: "Estátua de mármore dançando com chapéu-coco e luvas brancas", recorte: r("09", 449, 1089), adesivo: a("09", 900, 2126) },
  "chapeu-coco-2": { alt: "Estátua de mármore com chapéu-coco em pose de dança", recorte: r("10", 449, 959), adesivo: a("10", 900, 1879) },
  "chute-vermelho": { alt: "Estátua de mármore com a perna esticada para o alto, polainas vermelhas", recorte: r("11", 540, 980), adesivo: a("12", 900, 1601) },
  "arabesque-vermelho": { alt: "Estátua de mármore em arabesque, com polainas vermelhas", recorte: r("12", 699, 923), adesivo: a("13", 900, 1177) },
  corrida: { alt: "Estátua de mármore em passo largo de corrida, com polaina roxa", recorte: r("13", 556, 712), adesivo: a("11", 900, 1138) },
  microfone: { alt: "Mão de mármore segurando um microfone", recorte: r("14", 649, 1064), adesivo: a("14", 900, 1465) },
  "microfone-2": { alt: "Braço de mármore segurando um microfone com fio", recorte: r("15", 619, 1024), adesivo: a("15", 900, 1475) },
  sapatilha: { alt: "Sapatilha de ponta com fitas soltas", recorte: r("16", 524, 716), adesivo: a("16", 900, 1221) },
  enquadramento: { alt: "Mãos de mármore fazendo um enquadramento de câmera, com munhequeira lilás", recorte: r("17", 727, 870), adesivo: a("17", 900, 1071) },
  aplauso: { alt: "Mãos de mármore aplaudindo, com munhequeiras rosa", recorte: r("18", 747, 866), adesivo: a("18", 900, 1038) },
  "munhequeiras-rosa": { alt: "Duas mãos de mármore com munhequeiras rosa", recorte: r("19", 507, 843), adesivo: a("19", 900, 1471) },
  reverencia: { alt: "Estátua de mármore curvada em reverência, com polainas roxas", recorte: r("20", 534, 854), adesivo: a("20", 900, 1413) },
  "reverencia-2": { alt: "Estátua de mármore curvada em reverência, com polainas roxas", recorte: r("21", 625, 940), adesivo: a("21", 900, 1339) },
  ponta: { alt: "Pernas de mármore cruzadas na ponta, com sapatilhas", recorte: r("22", 334, 881), adesivo: a("22", 708, 1798) },
  "ponta-2": { alt: "Pernas de mármore cruzadas na ponta, com sapatilhas", recorte: r("23", 367, 881), adesivo: a("23", 775, 1804) },
  sapateado: { alt: "Perna de mármore com polaina vermelha e sapato de sapateado", recorte: r("24", 610, 846), adesivo: a("24", 900, 1233) },
  "sapateado-2": { alt: "Perna de mármore com polaina vermelha e sapato de sapateado", recorte: r("25", 615, 951), adesivo: a("25", 900, 1376) },
  batuta: { alt: "Braço de mármore regendo com uma batuta, com munhequeira lilás", recorte: r("26", 750, 750), adesivo: a("26", 900, 893) },
  claquete: { alt: "Mãos de mármore segurando uma claquete de cinema", recorte: r("27", 697, 731), adesivo: a("27", 900, 943) },
  "claquete-2": { alt: "Mãos de mármore abrindo uma claquete de cinema", recorte: r("28", 621, 655), adesivo: a("28", 900, 946) },
  alongamento: { alt: "Torso de mármore alongando para o lado, com munhequeira vermelha", recorte: r("29", 644, 933), adesivo: a("29", 900, 1294) },
  "alongamento-2": { alt: "Torso de mármore alongando para o lado, com munhequeira vermelha", recorte: r("30", 622, 848), adesivo: a("30", 900, 1216) },
};

export type Foto =
  | "chute-laranja"
  | "chapeu-vermelho"
  | "david-azul"
  | "espelho-barra"
  | "passo-lima"
  | "arabesque-laranja"
  | "sapateado-madeira"
  | "piano"
  | "microfone-rosa"
  | "cortina";

const f = (n: string) => `/brand/fotos/foto-${n}.webp`;

/** Fotos das estátuas no estúdio, todas 896×1200 (3:4). */
export const fotos: Record<Foto, { src: string; alt: string }> = {
  "chute-laranja": { src: f("01"), alt: "Estátua de mármore de saia dando um chute alto diante de um fundo infinito laranja" },
  "chapeu-vermelho": { src: f("02"), alt: "Estátua de mármore de chapéu-coco e luvas brancas dançando diante de um fundo vermelho" },
  "david-azul": { src: f("03"), alt: "Busto de Davi fazendo bola de chiclete rosa diante de um fundo azul" },
  "espelho-barra": { src: f("04"), alt: "Estátua de mármore alongando na barra de uma sala de dança com espelho" },
  "passo-lima": { src: f("05"), alt: "Estátua de mármore com polaina roxa dando um passo sobre fundo verde-limão" },
  "arabesque-laranja": { src: f("06"), alt: "Estátua de mármore em arabesque, com polainas vermelhas, diante de um fundo laranja" },
  "sapateado-madeira": { src: f("07"), alt: "Pés de mármore com polainas roxas e sapatos de sapateado num piso de madeira" },
  piano: { src: f("08"), alt: "Mãos de mármore tocando piano" },
  "microfone-rosa": { src: f("09"), alt: "Mão de mármore segurando um microfone diante de um fundo rosa" },
  cortina: { src: f("10"), alt: "Perna de mármore com polaina roxa saindo de trás de uma cortina vermelha de teatro" },
};

export const FOTO_W = 896;
export const FOTO_H = 1200;

export const papel = "/brand/papel/papel-amassado.webp";
export const fitas = {
  longa: { src: "/brand/fitas/fita-azul-01.webp", w: 900, h: 172 },
  curta: { src: "/brand/fitas/fita-azul-02.webp", w: 900, h: 306 },
} as const;
