#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const MAX_IMAGE_BYTES = 100 * 1024;

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const completed = plan.filter((i) => i.status === "completed");

const errors = [];
let infoChecked = 0;
let transChecked = 0;

for (const item of completed) {
  const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(artPath)) {
    errors.push(`Missing article JSON for completed item: ${item.slug}`);
    continue;
  }
  const art = JSON.parse(fs.readFileSync(artPath, "utf8"));

  if (item.type === "informational") {
    infoChecked++;
    if (art.wordCount < 850) {
      errors.push(`Informational wordCount < 850 (${art.wordCount}): ${item.slug}`);
    }
    if (art.image) {
      errors.push(`Informational article must NOT have image field: ${item.slug}`);
    }
    const strayImg = path.join(IMAGES_DIR, `${item.slug}.webp`);
    if (fs.existsSync(strayImg)) {
      errors.push(`Stray image exists for informational article: ${item.slug}.webp`);
    }
  } else {
    transChecked++;
    if (art.wordCount < 1100) {
      errors.push(`Transactional wordCount < 1100 (${art.wordCount}): ${item.slug}`);
    }
    const imgPath = path.join(IMAGES_DIR, `${item.slug}.webp`);
    if (!fs.existsSync(imgPath)) {
      errors.push(`Missing WebP image for transactional article: ${item.slug}.webp`);
    } else {
      const sz = fs.statSync(imgPath).size;
      if (sz === 0 || sz >= MAX_IMAGE_BYTES) {
        errors.push(`Image size out of bounds (${sz} bytes) for ${item.slug}.webp`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error("AUDIT FAILED:");
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}

console.log(
  `AUDIT PASS: ${completed.length} completed (${transChecked} transactional with <100KB .webp, ${infoChecked} informational with 0 images).`
);
