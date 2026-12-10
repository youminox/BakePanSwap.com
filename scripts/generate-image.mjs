#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const EDGE_URL =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/bakepanswap-images";
const IMG_TOKEN = process.env.BPS_IMG_TOKEN || "bps-img-2026";
const MAX_BYTES = 100 * 1024; // Strictly < 100 KB (102,400 bytes)

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return {};
  return JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
}

function saveUsedPrompts(data) {
  fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(data, null, 2) + "\n", "utf8");
}

export async function generateImageForTransactional(item) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `FORBIDDEN: Image generation is strictly prohibited for informational items (${item?.slug}).`
    );
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);

  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      return { path: outPath, bytes: stat.size, cached: true };
    }
  }

  const used = loadUsedPrompts();
  const promptText = item.uniqueVisualBrief || `Editorial kitchen photograph of ${item.amazonProductFocus}`;

  // Anti-similarity guard: ensure prompt text is not already used for a different slug
  for (const [prevSlug, prevInfo] of Object.entries(used)) {
    if (prevSlug !== item.slug && prevInfo.prompt === promptText) {
      throw new Error(`SIMILARITY_COLLISION: Prompt for ${item.slug} matches ${prevSlug}`);
    }
  }

  let data = null;
  let lastErr = "";
  const delays = [2000, 4000, 8000, 12000, 15000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    const res = await fetch(EDGE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-bps-token": IMG_TOKEN,
      },
      body: JSON.stringify({
        slug: item.slug,
        prompt: promptText,
        size: "landscape",
      }),
    });

    data = await res.json().catch(() => ({}));
    if (data.ok && data.b64_json) break;

    lastErr = String(data.error || res.status);
    if (/OPENAI_BILLING_BLOCK|insufficient_quota|billing/i.test(lastErr)) {
      throw new Error(`Image API billing block for ${item.slug}: ${lastErr}`);
    }
    if (attempt < delays.length) {
      await new Promise((r) => setTimeout(r, delays[attempt]));
    }
  }
  if (!data?.ok || !data?.b64_json) {
    throw new Error(`Image API failed for ${item.slug}: ${lastErr}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");

  // Resize & compress with sharp until strictly < 100 KB
  let width = 900;
  let quality = 74;
  let finalBuf = await sharp(rawBuf)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toBuffer();

  while (finalBuf.length >= MAX_BYTES && quality >= 35) {
    quality -= 8;
    if (quality < 50 && width > 680) width = 680;
    finalBuf = await sharp(rawBuf)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (finalBuf.length >= MAX_BYTES) {
    finalBuf = await sharp(rawBuf)
      .resize({ width: 560, withoutEnlargement: true })
      .webp({ quality: 40, effort: 6 })
      .toBuffer();
  }

  if (finalBuf.length >= MAX_BYTES) {
    throw new Error(`Could not compress ${item.slug}.webp below 100 KB (${finalBuf.length} bytes)`);
  }

  fs.writeFileSync(outPath, finalBuf);

  used[item.slug] = {
    prompt: promptText,
    model: data.model || "gpt-image-2.5-flare",
    bytes: finalBuf.length,
    createdAt: new Date().toISOString(),
  };
  saveUsedPrompts(used);

  return { path: outPath, bytes: finalBuf.length, model: data.model, cached: false };
}

// CLI mode: node scripts/generate-image.mjs <slug>
if (import.meta.url === `file://${process.argv[1]}`) {
  const targetSlug = process.argv[2];
  if (!targetSlug) {
    console.error("Usage: node scripts/generate-image.mjs <transactional-slug>");
    process.exit(1);
  }
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const item = plan.find((i) => i.slug === targetSlug);
  if (!item) {
    console.error(`Slug not found in seo-plan.json: ${targetSlug}`);
    process.exit(1);
  }
  const result = await generateImageForTransactional(item);
  console.log("Generated:", result);
}
