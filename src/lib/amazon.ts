export const AMAZON_TAG_US = "bakepanswap-20";
export const AMAZON_TAG_ES = "bakepanswap-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  cluster: string;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - Spain / Europe (ES): amazon.es with tag=bakepanswap-21
 * - USA & Americas / Global (US): amazon.com with tag=bakepanswap-20
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the user is browsing from Spain/Europe or US/Americas
 * based on browser timezone and language locale.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }

    return "US";
  } catch {
    return "US";
  }
}

export const BAKEWARE_CATALOG: Record<string, AmazonProductRecommendation> = {
  FAT_DADDIOS_9_ROUND: {
    id: "fat-daddios-9-round",
    badge: "Best 9-Inch Aluminum",
    title: "Fat Daddio's Anodized Aluminum 9-Inch x 2-Inch Round Cake Pan",
    subtitle:
      "Even-heating straight-sided anodized aluminum that prevents over-browning on edges and releases cleanly.",
    features: [
      "16-gauge anodized aluminum heats fast and cools quickly to stop carryover baking",
      "True 9\" x 2\" straight walls for level layer cakes and accurate batter height",
      "Non-reactive surface safe for lemon, buttermilk, and chocolate batters",
    ],
    cluster: "round-cake-pans",
    queryUS: "Fat Daddios 9 inch round cake pan anodized aluminum",
    queryES: "molde redondo 23cm aluminio anodizado pastel",
    ctaLabel: "Check Price on Amazon",
  },
  USA_PAN_9X13: {
    id: "usa-pan-9x13",
    badge: "Top 9x13 Rectangular",
    title: "USA Pan Bakeware Aluminized Steel 9 x 13-Inch Rectangular Cake Pan",
    subtitle:
      "Commercial-grade aluminized steel with corrugated airflow surface and Americoat nonstick release.",
    features: [
      "Heavy-duty aluminized steel resists warping at high oven temperatures",
      "Corrugated bottom promotes air circulation for uniform crumb",
      "Ideal upgrade when converting a 9-inch round recipe to a sheet or slab cake",
    ],
    cluster: "rectangular-square-pans",
    queryUS: "USA Pan 9x13 rectangular cake pan aluminized steel",
    queryES: "molde rectangular 33x23 cm acero aluminizado horno",
    ctaLabel: "Check Price on Amazon",
  },
  PYREX_9X13_GLASS: {
    id: "pyrex-9x13-glass",
    badge: "Best Glass Baking Dish",
    title: "Pyrex Basics 3-Quart (9x13-Inch) Clear Borosilicate Glass Baking Dish",
    subtitle:
      "See-through glass lets you monitor bottom browning for brownies, cobblers, and casseroles.",
    features: [
      "Thermal-shock resistant tempered glass with easy-grab handles",
      "Retains heat longer (remember to lower oven temp by 25°F vs aluminum)",
      "Dishwasher, freezer, and microwave safe for prep-to-table baking",
    ],
    cluster: "material-comparisons",
    queryUS: "Pyrex Basics 3 quart 9x13 glass baking dish",
    queryES: "Pyrex fuente rectangular vidrio 3 litros horno",
    ctaLabel: "Check Price on Amazon",
  },
  SILICONE_ROUND_SET: {
    id: "silicone-round-set",
    badge: "Best Flexible Silicone",
    title: "BPA-Free Platinum Silicone 9-Inch Round & 6-Inch Portion Cake Pan Set",
    subtitle:
      "Zero-stick flexible release for delicate sponges, cheesecakes, and small-batch two-pan splits.",
    features: [
      "100% food-grade platinum silicone withstands -40°F to 446°F",
      "Insulates outer edges slightly longer than metal for softer crusts",
      "Flexible sidewalls pop out fragile cakes without parchment collars",
    ],
    cluster: "material-comparisons",
    queryUS: "platinum silicone 9 inch round cake pan set BPA free",
    queryES: "molde silicona redondo 23cm reposteria sin BPA",
    ctaLabel: "Check Price on Amazon",
  },
  SPRINGFORM_9_LEAKPROOF: {
    id: "springform-9-leakproof",
    badge: "Best Leakproof Springform",
    title: "Nordic Ware / Heavy-Duty 9-Inch Nonstick Leakproof Springform Pan",
    subtitle:
      "Tight-latching stainless collar and waffle-textured base engineered for cheesecakes and tortes.",
    features: [
      "Precision latch seals thin batters without dripping in the oven",
      "2.75-inch tall walls accommodate deep New York cheesecake fills",
      "Pairs seamlessly with silicone water-bath protectors",
    ],
    cluster: "springform-cheesecake-pans",
    queryUS: "9 inch leakproof springform cheesecake pan",
    queryES: "molde desmontable 23cm tarta queso antifugas",
    ctaLabel: "Check Price on Amazon",
  },
  PULLMAN_LOAF_PAN: {
    id: "pullman-loaf-pan",
    badge: "Best Loaf & Pullman",
    title: "USA Pan 9 x 4 x 4-Inch Aluminized Steel Pullman Loaf Pan with Lid",
    subtitle:
      "Bake square sandwich loaves with the lid on or classic domed quick breads with the lid off.",
    features: [
      "Heavy aluminized steel delivers crisp golden sides and tender interior",
      "Includes sliding lid for uniform bakery-style sandwich slices",
      "Easy-clean silicone-based nonstick coating (PTFE and PFOA free)",
    ],
    cluster: "loaf-pullman-pans",
    queryUS: "USA Pan Pullman loaf pan with lid 9x4",
    queryES: "molde pan pullman con tapa acero aluminizado",
    ctaLabel: "Check Price on Amazon",
  },
  NORDIC_WARE_BUNDT: {
    id: "nordic-ware-bundt",
    badge: "Best Cast Aluminum Bundt",
    title: "Nordic Ware Heritage 10-Cup Cast Aluminum Bundt Pan",
    subtitle:
      "Thick cast aluminum conducts heat into the center chimney so dense pound cakes bake evenly.",
    features: [
      "Heavyweight cast aluminum yields crisp fluted definition and golden crust",
      "10-cup capacity fits standard 2-layer 9-inch cake batter conversions",
      "Premium nonstick interior releases intricate grooves cleanly",
    ],
    cluster: "bundt-tube-pans",
    queryUS: "Nordic Ware 10 cup cast aluminum bundt pan",
    queryES: "molde bundt cake aluminio fundido 10 tazas",
    ctaLabel: "Check Price on Amazon",
  },
  MUFFIN_12_CUP_PRO: {
    id: "muffin-12-cup-pro",
    badge: "Best 12-Cup Muffin Tin",
    title: "OXO Good Grips / USA Pan 12-Cup Heavy-Duty Muffin & Cupcake Pan",
    subtitle:
      "Convert any 9-inch cake batter into 12–18 uniform muffins or two small-portion bakes.",
    features: [
      "Micro-textured steel promotes even browning without burnt bottoms",
      "Wide rolled rims make oven-mitt handling safe and warp-free",
      "Standard 3.5 oz wells match classic bakery cupcake ratios",
    ],
    cluster: "muffin-portion-pans",
    queryUS: "12 cup heavy duty aluminized steel muffin pan",
    queryES: "molde 12 magdalenas cupcakes acero antiadherente",
    ctaLabel: "Check Price on Amazon",
  },
  PIE_TART_9_DEEP: {
    id: "pie-tart-9-deep",
    badge: "Best Pie & Tart Pan",
    title: "Emile Henry / Pyrex 9.5-Inch Deep-Dish Pie & Fluted Tart Pan",
    subtitle:
      "Holds 25% more fruit or custard filling than standard shallow 9-inch pie plates.",
    features: [
      "Gentle thermal diffusion bakes flaky bottom crusts without soggy centers",
      "Fluted rim shapes decorative edges effortlessly",
      "Scratch-resistant glaze lets you slice and serve directly in the dish",
    ],
    cluster: "pie-tart-quiche-pans",
    queryUS: "9.5 inch deep dish ceramic pie pan",
    queryES: "molde tarta quiche ceramica 24cm horno",
    ctaLabel: "Check Price on Amazon",
  },
  DIGITAL_SCALE_OXO: {
    id: "digital-scale-oxo",
    badge: "Essential Scaling Tool",
    title: "OXO Good Grips / Escali 0.1g Precision Digital Baking Scale",
    subtitle:
      "Multiply or divide any recipe by 0.62x or 1.45x to the exact gram when swapping pan sizes.",
    features: [
      "Pull-out display stays readable under wide 9x13 or 10-inch cake pans",
      "Instant grams / ounces / pounds tare function for one-bowl scaling",
      "Eliminates volume-cup measuring errors during fractional pan swaps",
    ],
    cluster: "baking-scaling-tools",
    queryUS: "precision digital kitchen baking scale grams ounces",
    queryES: "bascula cocina digital precision reposteria gramos",
    ctaLabel: "Check Price on Amazon",
  },
  COMPACT_6INCH_SET: {
    id: "compact-6inch-set",
    badge: "Best Small-Batch Set",
    title: "6-Inch Anodized Aluminum Two-Pan Small-Portion & Air Fryer Cake Set",
    subtitle:
      "Split one 9-inch cake recipe into two 6-inch mini cakes or bake in compact countertop ovens.",
    features: [
      "Two 6\" x 2\" pans equal ~89% of a single 9\" pan's surface area",
      "Fits Ninja, Cosori, and standard 5-to-8 quart air fryer baskets",
      "Straight sides stack cleanly for tiered smash cakes or two-portion bakes",
    ],
    cluster: "oven-compact-bakeware",
    queryUS: "6 inch round cake pan set of 2 anodized aluminum air fryer",
    queryES: "moldes redondos 15cm aluminio set 2 freidora aire",
    ctaLabel: "Check Price on Amazon",
  },
};

const CLUSTER_DEFAULT_IDS: Record<string, string[]> = {
  "round-cake-pans": ["FAT_DADDIOS_9_ROUND", "COMPACT_6INCH_SET", "DIGITAL_SCALE_OXO"],
  "rectangular-square-pans": ["USA_PAN_9X13", "PYREX_9X13_GLASS", "DIGITAL_SCALE_OXO"],
  "springform-cheesecake-pans": ["SPRINGFORM_9_LEAKPROOF", "SILICONE_ROUND_SET", "DIGITAL_SCALE_OXO"],
  "loaf-pullman-pans": ["PULLMAN_LOAF_PAN", "USA_PAN_9X13", "DIGITAL_SCALE_OXO"],
  "bundt-tube-pans": ["NORDIC_WARE_BUNDT", "FAT_DADDIOS_9_ROUND", "DIGITAL_SCALE_OXO"],
  "muffin-portion-pans": ["MUFFIN_12_CUP_PRO", "COMPACT_6INCH_SET", "DIGITAL_SCALE_OXO"],
  "pie-tart-quiche-pans": ["PIE_TART_9_DEEP", "PYREX_9X13_GLASS", "DIGITAL_SCALE_OXO"],
  "material-comparisons": ["FAT_DADDIOS_9_ROUND", "PYREX_9X13_GLASS", "SILICONE_ROUND_SET"],
  "baking-scaling-tools": ["DIGITAL_SCALE_OXO", "FAT_DADDIOS_9_ROUND", "USA_PAN_9X13"],
  "oven-compact-bakeware": ["COMPACT_6INCH_SET", "MUFFIN_12_CUP_PRO", "SILICONE_ROUND_SET"],
};

export function getAmazonRecommendationsForArticle(
  cluster: string,
  amazonProductFocus?: string,
  title?: string
): AmazonProductRecommendation[] {
  const keys = CLUSTER_DEFAULT_IDS[cluster] || ["FAT_DADDIOS_9_ROUND", "USA_PAN_9X13", "DIGITAL_SCALE_OXO"];
  const base = keys.map((k) => BAKEWARE_CATALOG[k]).filter(Boolean);

  if (amazonProductFocus) {
    const dynamicPick: AmazonProductRecommendation = {
      id: `focus-${cluster}`,
      badge: "Exact Topic Match",
      title: amazonProductFocus,
      subtitle: title
        ? `Top-rated Amazon options matched to "${title}".`
        : "Curated bakeware matched to this exact pan conversion guide.",
      features: [
        "Compare dimensions, wall depth, and material heat transfer",
        "Verified buyer ratings and prime-eligible bakeware listings",
        "Available on Amazon US (bakepanswap-20) and Amazon Spain (bakepanswap-21)",
      ],
      cluster,
      queryUS: amazonProductFocus,
      queryES: `${amazonProductFocus} molde reposteria`,
      ctaLabel: "View Top Picks on Amazon",
    };
    return [dynamicPick, ...base.slice(0, 2)];
  }

  return base;
}
