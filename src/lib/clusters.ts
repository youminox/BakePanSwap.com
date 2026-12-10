export interface ClusterMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  eyebrow: string;
  transactionalTarget: number;
  informationalTarget: number;
  defaultPanType: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "round-cake-pans",
    name: "Round Cake Pans & Layer Conversions",
    shortName: "Round Pans",
    description:
      "Compare 4-inch to 12-inch round cake pans, 2-inch vs. 3-inch wall depths, layer-splitting math, and straight-sided anodized aluminum rounds.",
    eyebrow: "Cluster 01 · Round Pans",
    transactionalTarget: 180,
    informationalTarget: 12,
    defaultPanType: "9-round",
  },
  {
    slug: "rectangular-square-pans",
    name: "Rectangular, Square & Sheet Pans",
    shortName: "Rectangular & Square",
    description:
      "9x13 casserole and cake pans, 8x8 and 9x9 square brownies, quarter and half sheet pans, and round-to-rectangular batter height swaps.",
    eyebrow: "Cluster 02 · Rectangular & Square",
    transactionalTarget: 180,
    informationalTarget: 12,
    defaultPanType: "9x13-rect",
  },
  {
    slug: "springform-cheesecake-pans",
    name: "Springform & Cheesecake Pans",
    shortName: "Springform",
    description:
      "Leakproof springform pans, water-bath silicone wraps, removable-bottom cheesecake tins, and crust-to-filling depth calculations.",
    eyebrow: "Cluster 03 · Springform",
    transactionalTarget: 150,
    informationalTarget: 10,
    defaultPanType: "9-springform",
  },
  {
    slug: "loaf-pullman-pans",
    name: "Loaf, Pullman & Quick Bread Pans",
    shortName: "Loaf & Pullman",
    description:
      "8.5x4.5 vs. 9x5 inch loaf pans, lidded Pullman sandwich tins, mini-loaf multi-cavity sets, and scaling a single loaf into two small portions.",
    eyebrow: "Cluster 04 · Loaf & Pullman",
    transactionalTarget: 150,
    informationalTarget: 10,
    defaultPanType: "9x5-loaf",
  },
  {
    slug: "bundt-tube-pans",
    name: "Bundt, Fluted & Angel Food Tube Pans",
    shortName: "Bundt & Tube",
    description:
      "6-cup, 10-cup, and 12-cup Bundt pans, heavy cast aluminum heat transfer, removable-cone angel food tubes, and batter displacement guides.",
    eyebrow: "Cluster 05 · Bundt & Tube",
    transactionalTarget: 150,
    informationalTarget: 10,
    defaultPanType: "10-bundt",
  },
  {
    slug: "muffin-portion-pans",
    name: "Muffin Tins & Small-Portion Bakeware",
    shortName: "Muffin & Portion",
    description:
      "Standard 12-cup, 6-cup jumbo, 24-cup mini muffin tins, ramekins, and dividing a full 9-inch cake recipe into two smaller portion bakes.",
    eyebrow: "Cluster 06 · Muffin & Portion",
    transactionalTarget: 150,
    informationalTarget: 10,
    defaultPanType: "12-muffin",
  },
  {
    slug: "pie-tart-quiche-pans",
    name: "Pie Dishes, Tart & Quiche Pans",
    shortName: "Pie & Tart",
    description:
      "9-inch standard vs. 9.5-inch deep-dish pie plates, fluted removable-bottom tart pans, ceramic vs. glass heat retention, and crust scaling.",
    eyebrow: "Cluster 07 · Pie & Tart",
    transactionalTarget: 130,
    informationalTarget: 8,
    defaultPanType: "9-pie",
  },
  {
    slug: "material-comparisons",
    name: "Aluminum vs. Glass vs. Silicone Bakeware",
    shortName: "Materials",
    description:
      "Side-by-side bake tests and thermal conductivity comparisons across anodized aluminum, borosilicate glass, food-grade silicone, and aluminized steel.",
    eyebrow: "Cluster 08 · Material Science",
    transactionalTarget: 150,
    informationalTarget: 12,
    defaultPanType: "9-round",
  },
  {
    slug: "baking-scaling-tools",
    name: "Digital Scales, Thermometers & Scaling Tools",
    shortName: "Scaling Tools",
    description:
      "0.1g digital kitchen scales, oven thermometers, cake strips, pre-cut parchment rounds, and liquid/dry measuring tools for exact pan conversions.",
    eyebrow: "Cluster 09 · Scaling Tools",
    transactionalTarget: 130,
    informationalTarget: 8,
    defaultPanType: "9-round",
  },
  {
    slug: "oven-compact-bakeware",
    name: "Air Fryer, Toaster Oven & Compact Bakeware",
    shortName: "Compact Bakeware",
    description:
      "6-inch and 7-inch pans sized for air fryers, countertop toaster ovens, stackable small-batch sets, and half-recipe bakeware kits.",
    eyebrow: "Cluster 10 · Compact Bakeware",
    transactionalTarget: 130,
    informationalTarget: 8,
    defaultPanType: "6-round",
  },
];

export const CLUSTER_MAP: Record<string, ClusterMeta> = Object.fromEntries(
  CLUSTERS.map((c) => [c.slug, c])
);

export function getClusterMeta(slug: string): ClusterMeta | undefined {
  return CLUSTER_MAP[slug];
}
