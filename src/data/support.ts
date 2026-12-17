import type { ImageMetadata } from "astro";
import type { Translations } from "../i18n/utils";
import posadaCorgiSecta from "../assets/buy-me-a-coffee/posada-corgi-secta.jpg";

// "Buy me a coffee" pages: voluntary contributions by CoDi or SPEI for photos
// shared for free. Nothing here processes or confirms payments; the page only
// shows how to send one.

// CoDi card exported from the Banamex app (QR, beneficiary, open amount), at
// src/assets/buy-me-a-coffee/codi.jpg (.png/.webp also work). Without it the
// page shows a notice instead of a code, so a placeholder can never be
// mistaken for the real one. It is served as-is, never recompressed.
const codiQrFiles = import.meta.glob<ImageMetadata>(
  "../assets/buy-me-a-coffee/codi.{png,jpg,jpeg,webp}",
  { eager: true, import: "default" },
);

export const bank = {
  name: "Banamex",
  beneficiary: "Rodrigo Acevedo Gutierrez",
  // 18 digits: bank (3) · branch (3) · account (11) · check digit (1).
  clabe: "002180701256873677",
  codiQr: Object.values(codiQrFiles)[0] as ImageMetadata | undefined,
};

// Suggested amounts in MXN; the visitor can always send any amount.
export const suggestedAmounts = [75, 100, 125];

export type CampaignId = keyof Translations["support"]["campaigns"];

// One entry per event. The page is served at /buy-me-a-coffee/<slug> (and
// /es/buy-me-a-coffee/<slug>); its text lives in `support.campaigns.<id>` in
// both locale files.
export const campaigns: {
  id: CampaignId;
  slug: string;
  // "YYYY-MM"
  date: string;
  albumUrl: string;
  // Card photo; also cropped to 1.91:1 (up to 1200px wide) for Open Graph.
  image: ImageMetadata;
  // Suggested SPEI concept, kept short because banks limit its length.
  concept: string;
}[] = [
  {
    id: "posada-corgi-secta",
    slug: "posada-corgi-secta-dic-2026",
    date: "2026-12",
    albumUrl: "https://photos.app.goo.gl/kvi28FMkTTyzuUaZ8",
    image: posadaCorgiSecta,
    concept: "Posada Corgi Secta",
  },
];

export const supportPath = (slug: string) => `buy-me-a-coffee/${slug}`;
