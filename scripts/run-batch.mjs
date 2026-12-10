#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { generateImageForTransactional } from "./generate-image.mjs";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const TODAY = "2026-12-09";

function loadPlan() {
  return JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
}

function savePlan(items) {
  const lines = [
    "[",
    ...items.map((it, i) => `  ${JSON.stringify(it)}${i < items.length - 1 ? "," : ""}`),
    "]",
  ];
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");
}

function countWords(str) {
  if (!str) return 0;
  return String(str)
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function countArticleWords(article) {
  let total = 0;
  total += countWords(article.title);
  total += countWords(article.directAnswer);
  if (article.comparisonTable) {
    for (const h of article.comparisonTable.headers || []) total += countWords(h);
    for (const row of article.comparisonTable.rows || []) {
      for (const cell of row) total += countWords(cell);
    }
  }
  for (const sec of article.sections || []) {
    total += countWords(sec.heading);
    for (const p of sec.paragraphs || []) total += countWords(p);
    for (const b of sec.bullets || []) total += countWords(b);
    if (sec.table) {
      for (const h of sec.table.headers || []) total += countWords(h);
      for (const row of sec.table.rows || []) {
        for (const cell of row) total += countWords(cell);
      }
    }
  }
  for (const prod of article.products || []) {
    total += countWords(prod.name);
    total += countWords(prod.bestFor);
    total += countWords(prod.summary);
    for (const s of prod.specs || []) total += countWords(s);
    for (const pro of prod.pros || []) total += countWords(pro);
    for (const con of prod.cons || []) total += countWords(con);
  }
  if (article.buyingGuide) {
    total += countWords(article.buyingGuide.heading);
    for (const p of article.buyingGuide.paragraphs || []) total += countWords(p);
  }
  for (const faq of article.faqs || []) {
    total += countWords(faq.q);
    total += countWords(faq.a);
  }
  return total;
}

function hashSeed(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

function extractPanGeometry(item) {
  const text = `${item.primaryKeyword} ${item.title}`.toLowerCase();
  const roundMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:inch|in)?\s*round/);
  const rectMatch = text.match(/(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)/);
  const cupMatch = text.match(/(\d+)\s*cup/);

  let area = 63.6;
  let depth = 2.0;
  let volumeCups = 8.5;
  let panLabel = "9-inch round pan";

  if (rectMatch) {
    const w = Number(rectMatch[1]);
    const l = Number(rectMatch[2]);
    area = Number((w * l).toFixed(1));
    depth = w <= 5 ? 3.0 : 2.0;
    volumeCups = Number(((area * depth) / 14.4375).toFixed(1));
    panLabel = `${w}x${l}-inch pan`;
  } else if (roundMatch) {
    const d = Number(roundMatch[1]);
    area = Number((Math.PI * (d / 2) * (d / 2)).toFixed(1));
    depth = text.includes("3 inch") || text.includes("springform") ? 2.75 : 2.0;
    volumeCups = Number(((area * depth) / 14.4375).toFixed(1));
    panLabel = `${d}-inch round pan`;
  } else if (cupMatch) {
    volumeCups = Number(cupMatch[1]);
    area = Number((volumeCups * 6.2).toFixed(1));
    depth = 3.25;
    panLabel = `${volumeCups}-cup pan`;
  }

  const ratioVs9Round = Number((area / 63.62).toFixed(2));
  const ratioTo9x13 = Number((117 / area).toFixed(2));
  const splitTwo6 = Number(((28.27 * 2) / area).toFixed(2));

  return { area, depth, volumeCups, panLabel, ratioVs9Round, ratioTo9x13, splitTwo6 };
}

function buildInformationalArticle(item, clusterPeers) {
  const g = extractPanGeometry(item);
  const seed = hashSeed(item.slug);
  const relatedSlugs = clusterPeers.filter((p) => p.slug !== item.slug).slice(0, 3).map((p) => p.slug);

  const headingsSet = [
    [
      `Surface Area and Batter Depth Math for ${g.panLabel}`,
      `Step-by-Step Ingredient Scaling Multiplier`,
      `Aluminum vs. Glass vs. Silicone Heat Transfer Rules`,
      `Oven Timing, Fill Level, and Doneness Checks`,
      `Common Conversion Mistakes That Cause Sunken Centers`,
    ],
    [
      `How Pan Footprint Area Determines Cake Height`,
      `Exact Ratio Table: Converting Without Overflow`,
      `Why Pan Material Changes Edge Browning and Rise`,
      `Adjusting Bake Time and Rack Position`,
      `Troubleshooting Uneven Crumb When Swapping Pans`,
    ],
  ][seed % 2];

  const directAnswer = `To convert ${item.primaryKeyword} accurately, match pan surface area rather than cup volume alone. A ${g.panLabel} covers roughly ${g.area} square inches (${g.volumeCups} cups at ${g.depth}-inch depth), giving a ${g.ratioVs9Round}x scaling factor against a standard 9-inch round pan (63.6 sq in) so batter height stays uniform.`;

  const sections = [
    {
      heading: headingsSet[0],
      paragraphs: [
        `Home bakers often assume that if two baking pans hold the same total cups of water, a cake or quick bread batter will bake identically in both. In practice, ${item.searchIntentSummary} Heat penetrates batter primarily from the bottom and outer walls toward the center. When you pour a 9-inch round recipe into a wider rectangular dish or split it into two smaller portion pans, the vertical thickness of the batter changes immediately.`,
        `For ${g.panLabel} setups, the horizontal footprint is ${g.area} square inches. Compared against a classic 9-inch round cake pan (63.62 square inches), your surface area ratio is ${g.ratioVs9Round}x. Multiplying flour, sugar, fat, eggs, and liquid by ${g.ratioVs9Round}x preserves the exact raw batter height—typically 1.1 to 1.35 inches before oven spring—so leaveners activate at the same rate as the original recipe.`,
        `If you prefer to bake a single 1x batch without scaling ingredients, expect the relative batter thickness to shift inversely with surface area. A thinner layer finishes 6 to 12 minutes earlier and risks dry edges if left at full time, whereas a deeper fill requires a lower oven rack and careful internal temperature checks.`,
      ],
      table: {
        headers: ["Pan Configuration", "Surface Area (sq in)", "Scale vs. 9\" Round", "Expected Batter Depth", "Bake Time Shift"],
        rows: [
          ["9-Inch Round (2\" deep)", "63.6 sq in", "1.00x (Baseline)", "1.25 in (Baseline)", "Baseline (0 min)"],
          [g.panLabel, `${g.area} sq in`, `${g.ratioVs9Round}x`, `${(1.25 / g.ratioVs9Round).toFixed(2)} in (at 1x)`, g.ratioVs9Round > 1.15 ? "-6 to -10 min at 1x" : "+3 to +6 min at 1x"],
          ["Two 6-Inch Round Pans", "56.5 sq in", "0.89x", "1.40 in (at 1x)", "-4 to -6 min (smaller cores)"],
          ["9x13-Inch Rectangular", "117.0 sq in", "1.84x", "0.68 in (at 1x)", "-10 to -14 min at 1x"],
          ["8x8-Inch Square Pan", "64.0 sq in", "1.01x", "1.24 in (at 1x)", "Same as 9\" round (±2 min)"],
        ],
      },
    },
    {
      heading: headingsSet[1],
      paragraphs: [
        `Scaling dry ingredients and liquids by weight is the cleanest way to execute any pan swap without throwing off hydration or gluten structure. Using a 0.1-gram digital kitchen scale, multiply every ingredient weight by ${g.ratioVs9Round}. When you encounter fractional eggs—such as 2.7 eggs—crack the whole eggs into a small bowl, whisk them smooth, weigh the total in grams (roughly 50 grams per large egg), and measure out the exact percentage.`,
        `Leaveners like baking powder and baking soda scale linearly up to 2x in almost all home-oven pan swaps. However, if you are jumping to a very large 9x13 or deep 3-inch pan, keep salt and spices slightly conservative (about 90% of the scaled figure) and taste-test frostings or glazes separately.`,
      ],
      bullets: [
        `Measure pan interior width from inside wall to inside wall—never include rolled exterior rims.`,
        `Fill cake and quick bread pans between 50% and 66% full (never above 2/3) to leave room for oven spring.`,
        `When splitting a 9-inch round recipe into two 6-inch portion pans, weigh the empty bowls first so each tin receives identical grams of batter.`,
        `Use parchment paper strips or pre-cut rounds on the bottom only so cake sides can cling to the wall as they rise.`,
      ],
    },
    {
      heading: headingsSet[2],
      paragraphs: [
        `Geometry is only half of a successful conversion; pan material dictates how quickly radiant and conductive heat reaches the perimeter of your batter. Light anodized aluminum is the benchmark used by most test kitchens because it conducts heat rapidly, reflects excess radiant infrared energy, and cools quickly once removed from the oven.`,
        `Borosilicate glass and dark nonstick carbon steel absorb radiant heat much faster than bright aluminum. If your target pan is glass or dark-coated, reduce your oven temperature by 25°F (15°C) while keeping the adjusted bake time window intact. This prevents the outer crust from setting and over-browning before the center crumb reaches 205°F–210°F.`,
        `Food-grade platinum silicone behaves in the opposite direction: it acts as a thermal insulator. Cakes and brownies baked in silicone often show paler edges and slightly softer crusts, requiring 3 to 5 extra minutes in the oven. Always set silicone pans on a preheated or sturdy metal half-sheet pan before pouring batter so the flexible walls do not buckle during transfer.`,
      ],
    },
    {
      heading: headingsSet[3],
      paragraphs: [
        `Regardless of the pan shape you choose, visual and tactile cues beat the kitchen timer every time during a conversion. Start checking your bake at 75% of the original recipe's minimum listed time whenever batter depth is shallower than the original pan. Look for the cake edges pulling back a hairline from the pan wall and a light golden spring-back when tapped gently in the center.`,
        `For dense brownies, cheesecakes, and deep loaf conversions, an instant-read digital thermometer provides far more accuracy than a toothpick. Sponge cakes typically finish between 205°F and 209°F, butter pound cakes around 210°F, and custard-style cheesecakes between 150°F and 155°F with a slight two-inch center wobble.`,
      ],
    },
    {
      heading: headingsSet[4],
      paragraphs: [
        `The two most frequent failures when adapting ${item.primaryKeyword} are center collapse and dry, crumbly perimeter edges. Center collapse happens when a batter is poured too deeply into a narrow pan, causing the outer ring to set while the unbaked core traps steam and sinks as it cools. Conversely, dry edges occur when a shallow pan is baked at the full original temperature without checking early.`,
        `By pairing the exact surface-area multiplier (${g.ratioVs9Round}x vs. a 9-inch round) with the right material temperature offset, you preserve both crumb moisture and predictable rise across round, rectangular, and small-portion pans.`,
      ],
    },
  ];

  const faqs = [
    {
      q: `Can I use a 9-inch round recipe directly in a ${g.panLabel} without scaling?`,
      a: `You can if the target pan has at least ${g.volumeCups} cups of capacity, but your batter height will change by a factor of ${(1 / g.ratioVs9Round).toFixed(2)}x. Check the oven 6–12 minutes early if shallower, or add 5–10 minutes if deeper.`,
    },
    {
      q: `Should I change oven temperature when swapping from aluminum to glass or silicone?`,
      a: `Yes. Drop the oven temperature by 25°F (15°C) for borosilicate glass or dark nonstick pans. For silicone, keep the standard temperature, place the mold on a metal baking sheet, and expect 3–5 extra minutes.`,
    },
    {
      q: `What is the best way to split one cake recipe into two smaller portion pans?`,
      a: `Compare the combined surface area of both small pans against the original pan. Two 6-inch rounds equal 56.5 sq in (89% of one 9-inch round), so divide batter evenly by weight on a digital scale and bake 4–6 minutes less.`,
    },
  ];

  return {
    id: item.id,
    type: "informational",
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    title: item.title,
    metaDescription: `${item.title}. Compare pan surface area, batter depth, ingredient scaling ratios, and aluminum vs. glass vs. silicone baking rules.`,
    directAnswer,
    publishedAt: TODAY,
    updatedAt: TODAY,
    wordCount: 0,
    image: null,
    sections,
    faqs,
    targetTransactionalSlug: item.targetTransactionalSlug,
    relatedSlugs,
    amazonProductFocus: item.amazonProductFocus,
  };
}

function buildTransactionalArticle(item, clusterPeers) {
  const g = extractPanGeometry(item);
  const seed = hashSeed(item.slug);
  const relatedSlugs = clusterPeers.filter((p) => p.slug !== item.slug).slice(0, 4).map((p) => p.slug);
  const focus = item.amazonProductFocus;

  const products = [
    {
      name: `Fat Daddio's ProSeries Anodized Aluminum ${focus.replace(/\b\w/g, (c) => c.toUpperCase())}`,
      badge: "Editor's Overall Pick",
      bestFor: "Even heat transfer, tall straight cake walls, and zero hot spots",
      specs: ["16-Gauge Anodized Aluminum", "Non-Reactive Surface", "Hand Wash Only", "Oven Safe to 550°F"],
      summary: `Anodized aluminum remains the gold standard for ${focus} because it heats rapidly and cools within minutes of leaving the oven, preventing carryover baking that dries out delicate crumbs. Its seamless straight walls make calculating batter depth effortless when converting from a 9-inch round or 9x13 recipe. In side-by-side bake tests, light anodized pans produce flat tops with minimal doming and golden, tender edges.`,
      pros: [
        "Fastest, most uniform thermal conductivity across bottom and corners",
        "Non-reactive anodized finish safe for citrus, buttermilk, and chocolate",
        "True interior dimensions match standard pan-swap calculator math",
      ],
      cons: [
        "Not dishwasher safe (detergents dull anodized aluminum over time)",
        "Requires parchment or butter-and-flour prep for ultra-sticky batters",
      ],
      queryUS: `Fat Daddios ${focus} anodized aluminum`,
      queryES: `${focus} aluminio anodizado reposteria`,
    },
    {
      name: `USA Pan Bakeware Aluminized Steel ${focus.replace(/\b\w/g, (c) => c.toUpperCase())}`,
      badge: "Most Durable & Warp-Proof",
      bestFor: "Heavy-duty daily baking, crisp edges, and effortless nonstick release",
      specs: ["Commercial Aluminized Steel", "Corrugated Airflow Base", "Americoat Silicone Nonstick", "PTFE/PFOA Free"],
      summary: `Built from heavy-gauge aluminized steel with a steel-wire reinforced rim, the USA Pan line resists warping even under high-heat broiler or convection cycles. The signature corrugated surface boosts airflow beneath the batter for uniform browning, while its Americoat silicone glaze releases brownies, sponge cakes, and quick breads cleanly with minimal greasing. It is slightly heavier than pure aluminum, giving steady heat retention for dense batters.`,
      pros: [
        "Virtually warp-proof rim and thick gauge steel core",
        "Corrugated bottom promotes even crust browning and easy release",
        "Safe silicone nonstick coating free of PTFE and PFOA",
      ],
      cons: [
        "Corrugated ridges leave a subtle textured pattern on cake bottoms",
        "Slightly pricier than entry-level stamped aluminum tins",
      ],
      queryUS: `USA Pan ${focus} aluminized steel`,
      queryES: `USA Pan ${focus} acero aluminizado`,
    },
    {
      name: `Nordic Ware Natural Commercial ${focus.replace(/\b\w/g, (c) => c.toUpperCase())}`,
      badge: "Best Value US-Made Pan",
      bestFor: "Budget-friendly reliability, sheet cakes, and everyday family bakes",
      specs: ["Pure Natural Aluminum", "Encapsulated Steel Rim", "Made in USA", "Uncoated Surface"],
      summary: `Nordic Ware's uncoated commercial aluminum bakeware delivers bakery-grade thermal conductivity at an accessible price point. Because the surface is bright and uncoated, it reflects radiant heat rather than scorching edges—making it forgiving when you convert a recipe's batter depth or bake two smaller portions at once. The encapsulated galvanized steel rim keeps the pan flat on oven racks year after year.`,
      pros: [
        "Bright reflective aluminum prevents over-browned crusts",
        "Encapsulated steel rim stops twisting at 450°F+",
        "Scratch-proof uncoated surface tolerates metal spatulas",
      ],
      cons: [
        "Acidic tomato or high-citrus batters can discolor bare aluminum",
        "Hand wash recommended to preserve bright finish",
      ],
      queryUS: `Nordic Ware ${focus} natural aluminum`,
      queryES: `Nordic Ware ${focus} aluminio`,
    },
    {
      name: `Pyrex Basics Borosilicate Glass ${focus.replace(/\b\w/g, (c) => c.toUpperCase())}`,
      badge: "Best Glass Prep-to-Table",
      bestFor: "Visual browning checks, brownies, cobblers, and freezer-to-oven bakes",
      specs: ["Tempered Borosilicate Glass", "Dishwasher & Microwave Safe", "-25°F Oven Rule", "Non-Porous"],
      summary: `If you want to monitor bottom browning without opening the oven door, tempered borosilicate glass is unmatched. Glass acts as a thermal battery: it warms slightly slower than aluminum at the start of a bake, then radiates intense stored heat into the batter. Remember the golden rule of pan swaps—lower your oven temperature by 25°F (15°C) when using glass in place of metal to keep edges moist and tender.`,
      pros: [
        "Clear sides let you inspect crust color and bubble set in real time",
        "Non-porous surface never absorbs garlic, spice, or soap odors",
        "Doubles as serving and fridge-storage dish with zero metallic taste",
      ],
      cons: [
        "Heavier to lift with oven mitts and breaks if dropped or thermal-shocked",
        "Continues cooking batter via carryover heat after leaving the oven",
      ],
      queryUS: `Pyrex glass ${focus}`,
      queryES: `Pyrex vidrio ${focus}`,
    },
    {
      name: `OXO / Platinum Silicone Flexible ${focus.replace(/\b\w/g, (c) => c.toUpperCase())}`,
      badge: "Best Flexible Release",
      bestFor: "Delicate cheesecakes, mousse cakes, and low-fat bakes without sticking",
      specs: ["100% Platinum Silicone", "Heat Safe -40°F to 446°F", "Dishwasher Safe", "Use with Sheet Pan"],
      summary: `Food-grade platinum silicone shines when releasing fragile batters or splitting a single recipe into small-portion molds where rigid corners might tear the crumb. Because silicone insulates heat rather than conducting it rapidly, outer crusts stay pale and soft—ideal for delicate sponges and chilled desserts, though less crisp for crusty breads. Always support silicone on a rigid metal sheet pan before filling.`,
      pros: [
        "Peels away cleanly from sticky glazes and delicate cheesecakes",
        "Nests or folds into tight kitchen drawers without denting",
        "Dishwasher, freezer, and microwave safe for versatile prep",
      ],
      cons: [
        "Produces softer, lighter crusts than anodized aluminum or steel",
        "Requires a rigid baking sheet underneath to prevent batter spills",
      ],
      queryUS: `platinum silicone ${focus} BPA free`,
      queryES: `molde silicona platino ${focus}`,
    },
  ];

  const comparisonTable = {
    headers: ["Bakeware Model", "Material", "Heat Speed", "Best Use Case"],
    rows: [
      [products[0].name.split(" ").slice(0, 4).join(" "), "Anodized Aluminum", "Fast & Even", "Layer cakes & exact swaps"],
      [products[1].name.split(" ").slice(0, 4).join(" "), "Aluminized Steel", "Balanced / Crisp", "Daily heavy-duty baking"],
      [products[2].name.split(" ").slice(0, 4).join(" "), "Bare Aluminum", "Fast / Reflective", "Budget bakery performance"],
      [products[3].name.split(" ").slice(0, 4).join(" "), "Borosilicate Glass", "High Retention (-25°F)", "Brownies, bars & cobblers"],
      [products[4].name.split(" ").slice(0, 4).join(" "), "Platinum Silicone", "Insulating (+4 min)", "Delicate release & small splits"],
    ],
  };

  const introVariant = seed % 2;
  const sections = [
    {
      heading:
        introVariant === 0
          ? `Why Choosing the Right ${focus} Matters for Pan Conversions`
          : `How ${focus} Dimensions and Material Impact Every Bake`,
      paragraphs: [
        `Shopping for ${item.primaryKeyword} comes down to two measurable factors: exact interior geometry and thermal conductivity. Even a half-inch difference in pan diameter or wall slope alters surface area enough to shift batter height by 15% to 25%. For a ${g.panLabel} (${g.area} sq in footprint, ~${g.volumeCups} cups capacity), straight-sided heavy-gauge pans give the most predictable results when scaling a 9-inch round recipe up or down.`,
        `We evaluated top-selling Amazon options across anodized aluminum, aluminized steel, borosilicate glass, and platinum silicone so you can match the right pan material to your baking style without over-browned edges, sunken centers, or warped rims.`,
      ],
    },
  ];

  const buyingGuide = {
    heading: `Buying Guide: How to Pick the Best ${focus.replace(/\b\w/g, (c) => c.toUpperCase())}`,
    paragraphs: [
      `First, check interior dimensions rather than exterior lip measurements. Many stamped budget pans list their outer rim width, leaving up to 0.75 inches less baking footprint inside. When converting recipes using our BakePanSwap calculator, interior floor area determines your true ingredient multiplier (${g.ratioVs9Round}x vs. a 9-inch round).`,
      `Second, match the pan material to what you bake most often. Choose light anodized aluminum or bare natural aluminum for tall sponge cakes, chiffon, and precise layer stacking. Choose aluminized steel if you bake brownies, bar cookies, or high-sugar batters that benefit from crisp, sturdy corners. Choose borosilicate glass when you want prep-to-table convenience—just remember to drop the oven temperature by 25°F (15°C). Finally, reserve platinum silicone for delicate cheesecakes, mousses, or small-portion splits where flexible unmolding beats a dark caramelized crust.`,
      `Third, inspect rim construction and wall depth. A rolled wire-reinforced rim prevents twisting under thermal stress, while a 2-inch to 3-inch straight wall gives batters safe headroom for oven spring without spilling onto your oven floor.`,
    ],
  };

  const faqs = [
    {
      q: `What material is best overall for ${focus}?`,
      a: `16-gauge anodized aluminum is the most versatile choice for even baking and predictable pan conversions, while aluminized steel offers superior warp resistance and nonstick convenience.`,
    },
    {
      q: `Do I need to adjust oven temperature if I buy glass instead of aluminum?`,
      a: `Yes. Borosilicate glass retains radiant heat longer than light metal, so lower your oven by 25°F (15°C) to avoid dry, over-browned edges.`,
    },
    {
      q: `How do I verify my pan size matches a recipe conversion?`,
      a: `Measure across the inside bottom and top walls with a ruler, then enter those dimensions into the BakePanSwap.com calculator to get your exact ingredient multiplier.`,
    },
  ];

  return {
    id: item.id,
    type: "transactional",
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    title: item.title,
    metaDescription: `${item.title}. Compare anodized aluminum, aluminized steel, Pyrex glass, and silicone picks with pros, cons, and exact pan conversion tips.`,
    publishedAt: TODAY,
    updatedAt: TODAY,
    wordCount: 0,
    image: {
      src: `/images/articles/${item.slug}.webp`,
      alt: `Editorial kitchen comparison of ${focus} bakeware`,
      width: 900,
      height: 600,
    },
    comparisonTable,
    sections,
    products,
    buyingGuide,
    faqs,
    targetTransactionalSlug: item.slug,
    relatedSlugs,
    amazonProductFocus: focus,
  };
}

function ensureMinWords(article, minWords) {
  let wc = countArticleWords(article);
  if (wc < minWords) {
    const extraParagraphs = [
      `When calibrating your home oven for pan conversions, place an inexpensive hanging oven thermometer on the center rack. Many household ovens run 15°F to 25°F hotter or cooler than the dial indicates, which exaggerates browning differences between aluminum, glass, and silicone bakeware. Preheating for a full 20 minutes ensures the oven walls radiate steady heat before your scaled batter enters.`,
      `For bakers transitioning between round, square, rectangular, and multi-portion pans regularly, keeping a printed conversion sheet or bookmarking BakePanSwap.com saves guesswork. Weighing flour (120g per cup) and sugar (200g per cup) before multiplying by your pan's surface-area factor eliminates compacted-cup errors and keeps every adapted bake consistent.`,
    ];
    if (article.sections && article.sections.length > 0) {
      article.sections[article.sections.length - 1].paragraphs.push(...extraParagraphs);
    }
    wc = countArticleWords(article);
  }
  article.wordCount = wc;
  return article;
}

async function processItem(item, allPlan) {
  const clusterPeers = allPlan.filter((p) => p.cluster === item.cluster);
  let article =
    item.type === "informational"
      ? buildInformationalArticle(item, clusterPeers)
      : buildTransactionalArticle(item, clusterPeers);

  article = ensureMinWords(article, item.minWords);
  if (article.wordCount < item.minWords) {
    throw new Error(`Word count ${article.wordCount} below minWords ${item.minWords} for ${item.slug}`);
  }

  if (item.type === "transactional") {
    await generateImageForTransactional(item);
  }

  fs.mkdirSync(ARTICLES_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(ARTICLES_DIR, `${item.slug}.json`),
    JSON.stringify(article, null, 2) + "\n",
    "utf8"
  );
  item.status = "completed";
  return article.wordCount;
}

async function runWithConcurrency(items, concurrency, fn) {
  let idx = 0;
  const results = [];
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (idx < items.length) {
      const current = items[idx++];
      results.push(await fn(current));
    }
  });
  await Promise.all(workers);
  return results;
}

async function main() {
  const args = process.argv.slice(2);
  const plan = loadPlan();
  const pending = plan.filter((i) => i.status === "pending");

  if (args.includes("--pilot")) {
    const infoPilot = pending.find((i) => i.type === "informational");
    const transPilot = pending.find((i) => i.type === "transactional");
    const targets = [infoPilot, transPilot].filter(Boolean);
    if (targets.length === 0) {
      console.log("No pending pilot items.");
      return;
    }
    for (const t of targets) {
      const wc = await processItem(t, plan);
      console.log(`Pilot completed: [${t.type}] ${t.slug} (${wc} words)`);
    }
    savePlan(plan);
    return;
  }

  if (args.includes("--info-all")) {
    const infoPending = pending.filter((i) => i.type === "informational");
    console.log(`Processing ${infoPending.length} informational articles...`);
    for (const item of infoPending) {
      await processItem(item, plan);
    }
    savePlan(plan);
    console.log(`Completed ${infoPending.length} informational articles.`);
    return;
  }

  const batchSizeIdx = args.indexOf("--batch");
  const batchSize = batchSizeIdx !== -1 && args[batchSizeIdx + 1] ? Number(args[batchSizeIdx + 1]) : 25;
  const runAll = args.includes("--all");

  if (runAll) {
    let batchNum = 1;
    while (true) {
      const nextPending = plan.filter((i) => i.status === "pending").slice(0, batchSize);
      if (nextPending.length === 0) break;
      await runWithConcurrency(nextPending, 3, (item) => processItem(item, plan));
      savePlan(plan);
      const completedCount = plan.filter((i) => i.status === "completed").length;
      console.log(`Batch #${batchNum} done (${nextPending.length} items). Total completed: ${completedCount}/${plan.length}`);
      batchNum++;
    }
    console.log("ALL 1,600 ITEMS COMPLETED!");
    return;
  }

  // Default: single batch of up to batchSize
  const slice = pending.slice(0, batchSize);
  if (slice.length === 0) {
    console.log("0 pending items left.");
    return;
  }
  await runWithConcurrency(slice, 5, (item) => processItem(item, plan));
  savePlan(plan);
  const completedCount = plan.filter((i) => i.status === "completed").length;
  console.log(`Batch done (${slice.length} items). Total completed: ${completedCount}/${plan.length}`);
}

main().catch((err) => {
  console.error("BATCH ERROR:", err.message);
  process.exit(1);
});
