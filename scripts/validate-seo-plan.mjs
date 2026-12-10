#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");

if (!fs.existsSync(PLAN_PATH)) {
  console.error("ERROR: data/seo-plan.json not found.");
  process.exit(1);
}

const items = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const trans = items.filter((i) => i.type === "transactional");
const info = items.filter((i) => i.type === "informational");

const errors = [];

if (trans.length !== 1500) {
  errors.push(`Expected 1500 transactional items, got ${trans.length}`);
}
if (info.length !== 100) {
  errors.push(`Expected 100 informational items, got ${info.length}`);
}

const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const transSlugs = new Set(trans.map((t) => t.slug));

for (const item of items) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = item.primaryKeyword.trim().toLowerCase();
  if (keywords.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  keywords.add(kw);

  const tt = item.title.trim().toLowerCase();
  if (titles.has(tt)) errors.push(`Duplicate title: ${item.title}`);
  titles.add(tt);

  if (item.type === "informational") {
    if (item.requiresImage !== false) errors.push(`Informational has requiresImage=true: ${item.slug}`);
    if (item.uniqueVisualBrief !== null) errors.push(`Informational has non-null visual brief: ${item.slug}`);
    if (item.minWords < 850) errors.push(`Informational minWords < 850: ${item.slug}`);
    if (!transSlugs.has(item.targetTransactionalSlug)) {
      errors.push(`Informational targetTransactionalSlug missing: ${item.slug} -> ${item.targetTransactionalSlug}`);
    }
    if (/^best\s/i.test(item.title)) {
      errors.push(`Informational title starts with 'Best ': ${item.title}`);
    }
  } else if (item.type === "transactional") {
    if (item.requiresImage !== true) errors.push(`Transactional has requiresImage=false: ${item.slug}`);
    if (!item.uniqueVisualBrief) errors.push(`Transactional missing uniqueVisualBrief: ${item.slug}`);
    if (item.minWords < 1100) errors.push(`Transactional minWords < 1100: ${item.slug}`);
  } else {
    errors.push(`Unknown type ${item.type} on ${item.slug}`);
  }
}

if (errors.length > 0) {
  console.error("SEO PLAN VALIDATION FAILED:");
  for (const e of errors.slice(0, 25)) console.error(" -", e);
  process.exit(1);
}

console.log(
  `PASS: 1,600 URLs validated (${trans.length} transactional, ${info.length} informational), 0 duplicates, 0 cannibalization.`
);
