#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const CLUSTER_CONFIGS = [
  {
    cluster: "round-cake-pans",
    transCount: 180,
    infoCount: 12,
    subjects: [
      "4 inch round cake pan",
      "5 inch round cake pan",
      "6 inch round cake pan",
      "7 inch round cake pan",
      "8 inch round cake pan",
      "9 inch round cake pan",
      "10 inch round cake pan",
      "12 inch round cake pan",
      "14 inch round cake pan",
      "9x2 inch straight sided round pan",
      "9x3 inch deep round cake pan",
      "6 inch two pan layer cake set",
      "8 inch three tier cake pan set",
      "9 inch removable bottom round pan",
      "10 inch anodized aluminum round pan",
    ],
    modifiers: [
      "best for even layer cakes",
      "anodized aluminum buyer guide",
      "heavy gauge vs thin wall review",
      "for sponge and chiffon cakes",
      "with straight sides for tall layers",
      "for convection oven baking",
      "nonstick vs bare aluminum comparison",
      "for wedding tier stacking",
      "commercial bakery grade review",
      "for gluten free cake batters",
      "with parchment round compatibility",
      "for small batch two portion cakes",
    ],
    infoTopics: [
      ["how to convert 9 inch round cake to 8 inch round", "Convert a 9-Inch Round Cake Recipe to 8-Inch Round Pans"],
      ["how to split 9 inch round cake into two 6 inch pans", "How to Split a 9-Inch Round Cake Into Two 6-Inch Portion Pans"],
      ["9 inch round vs 10 inch round batter depth math", "9-Inch vs. 10-Inch Round Pan: Surface Area and Batter Depth Math"],
      ["2 inch vs 3 inch deep round cake pan bake time", "2-Inch vs. 3-Inch Deep Round Cake Pans: How Depth Changes Bake Time"],
      ["how much batter fits in a 9 inch round cake pan", "How Much Batter Fits in a 9-Inch Round Pan? (Cup & Gram Chart)"],
      ["why round cakes dome in the center and how to fix", "Why Round Cakes Dome in the Center (And How Pan Material Affects Rise)"],
      ["how to line a 9 inch round pan with parchment paper", "How to Cut and Fit Parchment Rounds for Any Round Cake Pan"],
      ["converting 12 inch round sheet recipe to 9 inch rounds", "How to Scale Down a 12-Inch Round Cake Recipe to 9-Inch Pans"],
      ["7 inch round cake pan conversions for air fryers", "7-Inch Round Pan Conversions for Compact Ovens and Air Fryers"],
      ["straight sided vs sloped round cake pan volume loss", "Straight-Sided vs. Sloped Round Pans: Real Batter Volume Differences"],
      ["how to adjust oven temp for dark nonstick round pans", "Dark Nonstick vs. Light Aluminum Round Pans: Oven Temperature Rules"],
      ["4 inch mini round smash cake scaling formula", "How to Scale a Standard Cake Recipe for 4-Inch Mini Round Pans"],
    ],
  },
  {
    cluster: "rectangular-square-pans",
    transCount: 180,
    infoCount: 12,
    subjects: [
      "9x13 rectangular cake pan",
      "8x8 square baking pan",
      "9x9 square baking pan",
      "10x10 square cake pan",
      "11x7 rectangular baking pan",
      "13x18 half sheet pan",
      "9x13 quarter sheet cake pan",
      "9x13 pan with snap on lid",
      "8x8 brownie pan with dividers",
      "9x13 aluminized steel roasting pan",
      "9x13 borosilicate glass baking dish",
      "8x8 ceramic square baker",
      "10x15 jelly roll pan",
      "9x13 heavy duty sheet cake pan",
      "7x11 small rectangular cake pan",
    ],
    modifiers: [
      "best for sheet cakes and bars",
      "aluminized steel vs glass review",
      "for fudge brownies and blondies",
      "for cinnamon rolls and focaccia",
      "with sharp corners for clean slices",
      "warp resistant high heat buyer guide",
      "for potluck transport with lid",
      "ceramic vs metal comparison",
      "for tres leches and soaked cakes",
      "for crispy edges vs chewy centers",
      "commercial half sheet buyer guide",
      "for small household batch baking",
    ],
    infoTopics: [
      ["convert 9 inch round cake to 9x13 rectangular pan", "How to Convert a 9-Inch Round Cake Recipe to a 9x13 Rectangular Pan"],
      ["8x8 square vs 9 inch round pan batter height", "8x8 Square vs. 9-Inch Round Pan: Surface Area & Batter Height Guide"],
      ["8x8 vs 9x9 square pan ingredient scaling math", "8x8 vs. 9x9 Square Baking Pan: Exact Scaling Multiplier & Bake Time"],
      ["11x7 rectangular pan vs 8x8 square conversion", "11x7 Rectangular Pan vs. 8x8 Square: Can You Swap Without Scaling?"],
      ["how to halve a 9x13 recipe into an 8x8 pan", "How to Halve a 9x13 Cake or Brownie Recipe Into an 8x8 Pan"],
      ["9x13 metal vs glass baking dish temperature rule", "9x13 Metal vs. Glass Baking Dish: When to Drop Oven Temp by 25°F"],
      ["jelly roll pan 10x15 vs half sheet 13x18 swap", "10x15 Jelly Roll Pan vs. 13x18 Half Sheet: Surface Area Conversion"],
      ["why corner brownies burn in square aluminum pans", "Why Corner Brownies Overbake in Square Pans (And How Pan Choice Helps)"],
      ["converting two 9 inch round layers to one 9x13", "Converting Two 9-Inch Round Cake Layers Into One 9x13 Sheet Cake"],
      ["how deep should batter be in a 9x13 cake pan", "Ideal Batter Depth in a 9x13 Pan to Prevent Overflow or Dryness"],
      ["quarter sheet vs 9x13 pan rim height differences", "Quarter Sheet Pan vs. 9x13 Cake Pan: Rim Height & Volume Math"],
      ["scaling yeast dough from 9x13 to two 7x11 pans", "How to Split a 9x13 Cinnamon Roll Batch Into Two 7x11 Pans"],
    ],
  },
  {
    cluster: "springform-cheesecake-pans",
    transCount: 150,
    infoCount: 10,
    subjects: [
      "9 inch leakproof springform pan",
      "8 inch cheesecake springform pan",
      "10 inch tall springform pan",
      "7 inch instant pot springform pan",
      "6 inch mini springform pan",
      "9 inch glass bottom springform pan",
      "silicone springform water bath wrap",
      "9 inch removable bottom torte pan",
      "4 inch mini springform set of 4",
      "heart shaped springform pan",
      "nonstick stainless latch springform",
      "anodized aluminum push pan",
      "9x3 extra deep springform pan",
      "11 inch catering springform pan",
      "ceramic base springform cheesecake pan",
    ],
    modifiers: [
      "best for baked new york cheesecake",
      "water bath leakproof buyer guide",
      "for no bake mousse and icebox cakes",
      "removable glass base review",
      "for dense European tortes",
      "heavy duty latch durability comparison",
      "for gluten free almond crust tarts",
      "compact pressure cooker sizing guide",
      "carbon steel vs anodized aluminum review",
      "best for beginners and gift bakers",
    ],
    infoTopics: [
      ["convert 9 inch springform cheesecake to 8x8 square", "How to Convert a 9-Inch Springform Cheesecake to an 8x8 Square Pan"],
      ["9 inch springform vs 9 inch round cake pan depth", "9-Inch Springform vs. Standard 9-Inch Round Pan: Depth & Volume Guide"],
      ["how to prevent springform pan leaks in a water bath", "How to Seal a Springform Pan Against Water Bath Leaks"],
      ["scaling 10 inch cheesecake recipe down to 7 inch", "Scaling a 10-Inch Cheesecake Recipe Down to a 7-Inch Springform"],
      ["converting 9 inch cheesecake into mini muffin cups", "How to Turn a 9-Inch Cheesecake Recipe Into Mini Cheesecake Bites"],
      ["glass base vs metal base springform heat transfer", "Glass Base vs. Metal Base Springform Pans: Crust Browning Compared"],
      ["how full to fill a springform pan without cracking", "How Full Should You Fill a Springform Pan? (Crack Prevention Math)"],
      ["springform vs push pan for delicate mousse cakes", "Springform vs. Push Pan: Which Releases Delicate Cakes Cleaner?"],
      ["how to adjust bake time for 6 inch tall cheesecakes", "Adjusting Oven Time When Baking Tall 6-Inch Mini Cheesecakes"],
      ["converting graham cracker crust for larger springform", "Graham Cracker Crust Scaling Chart for 6, 7, 8, 9 & 10-Inch Pans"],
    ],
  },
  {
    cluster: "loaf-pullman-pans",
    transCount: 150,
    infoCount: 10,
    subjects: [
      "9x5 inch aluminum loaf pan",
      "8.5x4.5 inch quick bread loaf pan",
      "9x4x4 pullman loaf pan with lid",
      "13x4 long pullman sandwich pan",
      "mini loaf pan 8 cavity set",
      "borosilicate glass loaf pan",
      "cast iron bread loaf pan",
      "ceramic glazed loaf pan",
      "silicone reinforced frame loaf pan",
      "4 cavity mini sourdough loaf pan",
      "1 pound bread tin",
      "2 pound brioche loaf pan",
      "nonstick perforated baguette loaf pan",
      "stainless steel meatloaf and bread pan",
      "carbon steel fluted pound cake loaf pan",
    ],
    modifiers: [
      "best for banana bread and pound cake",
      "with sliding lid for sandwich bread",
      "aluminized steel vs glass comparison",
      "for high hydration sourdough loaves",
      "even rise without soggy bottom review",
      "mini portion gift loaf buyer guide",
      "for dense fruitcake and zucchini bread",
      "heavy gauge warp proof review",
      "for crispy crust artisan loaves",
      "dishwasher safe everyday buyer guide",
    ],
    infoTopics: [
      ["8.5x4.5 vs 9x5 loaf pan capacity and bake time", "8.5x4.5 vs. 9x5 Loaf Pan: Volume Differences and Bake Time Math"],
      ["convert 9x5 loaf recipe into two mini loaf pans", "How to Split One 9x5 Loaf Recipe Into Two Mini Portion Loaves"],
      ["convert banana bread from 9x5 loaf to 8x8 square", "Converting Banana Bread From a 9x5 Loaf Pan to an 8x8 Square Pan"],
      ["pullman loaf pan with lid dough weight formula", "Pullman Loaf Pan Dough Weight Formula (Preventing Lid Overflow)"],
      ["glass vs metal loaf pan for banana bread crust", "Glass vs. Metal Loaf Pans: Why Quick Breads Brown Differently"],
      ["how to convert 9x5 loaf batter into 12 muffins", "How to Bake a 9x5 Quick Bread Recipe as 12 Standard Muffins"],
      ["why quick breads sink in the middle of deep loaf pans", "Why Quick Breads Sink in Deep Loaf Pans (And How Depth Affects Set)"],
      ["converting pound cake from bundt pan to two loaf pans", "Converting a 10-Cup Bundt Pound Cake Into Two 8.5x4.5 Loaf Pans"],
      ["greasing vs parchment sling for metal loaf pans", "Parchment Sling vs. Butter & Flour for Clean Loaf Pan Release"],
      ["how pan color changes quick bread bake time", "Light Aluminum vs. Dark Nonstick Loaf Pans: Timing & Temp Rules"],
    ],
  },
  {
    cluster: "bundt-tube-pans",
    transCount: 150,
    infoCount: 10,
    subjects: [
      "10 cup cast aluminum bundt pan",
      "12 cup classic fluted bundt pan",
      "6 cup small batch bundt pan",
      "10 inch angel food tube pan",
      "removable bottom chiffon cake pan",
      "mini bundtlet 6 cavity pan",
      "silicone fluted bundt mold",
      "geometric cathedral bundt pan",
      "heritage swirl cast bundt pan",
      "kugelhopf fluted tube pan",
      "8 inch tall angel food pan",
      "nonstick heavy steel bundt pan",
      "copper tone cast bundt pan",
      "15 cup extra large party bundt pan",
      "bavarian ring bundt pan",
    ],
    modifiers: [
      "best for dense sour cream pound cake",
      "cast aluminum nonstick release review",
      "for tall airy angel food and chiffon",
      "small batch 6 cup buyer guide",
      "intricate groove release comparison",
      "removable cone base review",
      "for boxed mix and scratch recipes",
      "heavyweight even heat buyer guide",
      "for individual dessert bundtlets",
      "silicone vs cast metal bake review",
    ],
    infoTopics: [
      ["convert 10 cup bundt cake to two 9 inch rounds", "How to Convert a 10-Cup Bundt Cake Recipe Into Two 9-Inch Round Pans"],
      ["6 cup vs 10 cup vs 12 cup bundt pan scaling chart", "6-Cup vs. 10-Cup vs. 12-Cup Bundt Pans: Exact Scaling Multipliers"],
      ["why bundt cakes stick and how to prep intricate pans", "Why Bundt Cakes Stick (And the Flour-Paste Release Method That Works)"],
      ["convert 9x13 cake recipe to a 12 cup bundt pan", "Converting a 9x13 Sheet Cake Recipe Into a 12-Cup Bundt Pan"],
      ["angel food tube pan vs bundt pan why you cant swap", "Angel Food Tube Pan vs. Bundt Pan: Why Nonstick Ruins Sponge Rise"],
      ["how to measure bundt pan cup capacity with water", "How to Measure Any Unmarked Bundt Pan's Exact Cup Capacity"],
      ["scaling a 12 cup bundt recipe into mini bundtlets", "Scaling a Full Bundt Recipe Into 6-Cavity Mini Bundtlets"],
      ["cast aluminum vs thin stamped steel bundt heat test", "Cast Aluminum vs. Thin Steel Bundt Pans: Crust & Crumb Comparison"],
      ["how full to fill a bundt pan to prevent overflow", "The Two-Thirds Fill Rule for Fluted Bundt Pans"],
      ["converting chiffon cake from 10 inch tube to 9 inch", "Scaling a 10-Inch Chiffon Tube Cake Down to an 8 or 9-Inch Pan"],
    ],
  },
  {
    cluster: "muffin-portion-pans",
    transCount: 150,
    infoCount: 10,
    subjects: [
      "12 cup standard muffin pan",
      "24 cup mini muffin tin",
      "6 cup jumbo bakery muffin pan",
      "6 cup standard small batch muffin tin",
      "silicone 12 cup muffin tray",
      "aluminized steel cupcake pan",
      "nonstick popover 6 cup pan",
      "4 inch ceramic creme brulee ramekins",
      "6 ounce custard baking ramekins",
      "12 cavity madeleine shell pan",
      "6 cup Texas size muffin tin",
      "stainless steel 12 cup muffin pan",
      "donut 6 cavity baking pan",
      "brownie edge 12 cavity square pan",
      "air fryer 6 cup silicone muffin tray",
    ],
    modifiers: [
      "best for domed bakery style muffins",
      "heavy gauge aluminized steel review",
      "for small two person portion baking",
      "cupcake liner fit and browning guide",
      "silicone vs metal cup comparison",
      "for egg bites and savory quiche cups",
      "for tall golden popovers",
      "dishwasher safe stainless review",
      "for mini portion cake splitting",
      "nonstick warp resistant buyer guide",
    ],
    infoTopics: [
      ["convert 9 inch round cake to 12 standard cupcakes", "How to Convert a 9-Inch Round Cake Recipe Into Standard Cupcakes"],
      ["standard vs jumbo vs mini muffin pan volume chart", "Standard vs. Jumbo vs. Mini Muffin Tins: Batter Volume & Bake Times"],
      ["how to divide a full cake batter into ramekins", "Splitting One Cake Recipe Into Individual Ceramic Ramekins"],
      ["metal vs silicone muffin pan dome height test", "Metal vs. Silicone Muffin Trays: Which Gives Taller Bakery Domes?"],
      ["how to bake 6 muffins from a 12 muffin recipe", "Halving a 12-Muffin Recipe for Small 6-Cup Portion Tins"],
      ["converting 8x8 brownie batter into muffin cups", "Converting an 8x8 Brownie Recipe Into Chewy Muffin-Tin Brownie Bites"],
      ["why cupcakes pull away from paper liners", "Why Cupcakes Shrink From Liners (Pan Heat & Batter Fill Math)"],
      ["baking two small portion cakes instead of one 9 inch", "Baking Two Small Portion Cakes From One 9-Inch Recipe"],
      ["popover pan vs standard muffin tin depth difference", "Popover Pan vs. Muffin Tin: Why Cup Depth Changes Steam Lift"],
      ["how to adjust oven temp for 24 cup mini muffin tins", "Mini Muffin Tin Bake Time & Temperature Rules to Prevent Dry Edges"],
    ],
  },
  {
    cluster: "pie-tart-quiche-pans",
    transCount: 130,
    infoCount: 8,
    subjects: [
      "9 inch glass pie plate",
      "9.5 inch deep dish ceramic pie pan",
      "9 inch aluminum pie tin",
      "10 inch deep dish pie dish",
      "9 inch fluted removable bottom tart pan",
      "4 inch mini tartlet pans set",
      "11 inch rectangular tart pan",
      "9.5 inch quiche baking dish",
      "cast iron skillet pie pan",
      "perforated carbon steel tart ring",
      "silicone pie crust shield",
      "ceramic pie weights for blind baking",
      "8 inch small batch pie plate",
    ],
    modifiers: [
      "best for crisp flaky bottom crusts",
      "ceramic vs borosilicate glass review",
      "removable bottom fluted edge guide",
      "deep dish apple and pecan pie review",
      "for savory quiche and galettes",
      "individual mini portion tart buyer guide",
      "heavy duty heat retention comparison",
      "for blind baking without shrinkage",
      "aluminized steel vs stoneware review",
      "beginner friendly rim design guide",
    ],
    infoTopics: [
      ["9 inch standard vs 9.5 inch deep dish pie volume", "9-Inch Standard vs. 9.5-Inch Deep-Dish Pie Plate: Filling Volume Math"],
      ["glass vs ceramic vs metal pie pan crust crispness", "Glass vs. Ceramic vs. Aluminum Pie Pans: Which Prevents Soggy Bottoms?"],
      ["convert 9 inch pie recipe into four 4 inch tartlets", "Converting a 9-Inch Pie Recipe Into Four 4-Inch Mini Tartlets"],
      ["rectangular 11x4 tart pan vs 9 inch round tart", "Rectangular 11x4 Tart Pan vs. 9-Inch Round Tart: Surface Area Swap"],
      ["how to scale pie crust dough for a 10 inch dish", "How to Scale Pie Crust Dough From a 9-Inch to a 10-Inch Deep Dish"],
      ["quiche dish depth vs standard pie plate bake time", "Quiche Dish vs. Pie Plate: How Extra Depth Changes Custard Set Time"],
      ["converting round galette dough to a tart pan", "Converting Freeform Galette Recipes Into Fluted Tart Pans"],
      ["why metal pie pans bake faster than stoneware", "Why Metal Pie Pans Bake Faster Than Ceramic Stoneware"],
    ],
  },
  {
    cluster: "material-comparisons",
    transCount: 150,
    infoCount: 12,
    subjects: [
      "anodized aluminum vs aluminized steel bakeware",
      "pyrex glass vs metal 9x13 baking pan",
      "platinum silicone vs aluminum cake pans",
      "dark nonstick vs light aluminum cake pans",
      "ceramic stoneware vs glass pie dishes",
      "cast iron vs aluminum skillet baking",
      "stainless steel vs aluminum sheet pans",
      "copper vs anodized aluminum tart pans",
      "ptfe free ceramic coated bakeware set",
      "heavy gauge 16 vs 18 gauge aluminum pans",
      "carbon steel vs cast aluminum bundt pans",
      "tempered glass vs porcelain quiche dish",
      "silicone bakeware with steel support rim",
      "bare aluminum vs anodized aluminum cake pan",
      "commercial uncoated vs nonstick half sheet",
    ],
    modifiers: [
      "side by side heat test review",
      "best for even crumb and browning",
      "durability and warp resistance guide",
      "for high sugar cakes and brownies",
      "for delicate sponge and angel food",
      "oven temperature adjustment comparison",
      "dishwasher safety and longevity review",
      "best value home baker set",
      "for high altitude baking performance",
      "scratch resistance and care guide",
    ],
    infoTopics: [
      ["aluminum vs glass vs silicone baking pan comparison", "Aluminum vs. Glass vs. Silicone Baking Pans: Complete Thermal Guide"],
      ["why glass pans require lowering oven temp 25 degrees", "Why Glass Baking Dishes Require Dropping Oven Temp by 25°F"],
      ["do silicone cake pans need greasing and a sheet pan", "Do Silicone Cake Pans Need Greasing and a Metal Sheet Underlay?"],
      ["dark nonstick coating heat absorption explained", "How Dark Nonstick Coatings Speed Up Browning (And Cause Dry Edges)"],
      ["anodized aluminum vs bare aluminum reactivity", "Anodized vs. Bare Aluminum Bakeware: Reactivity, Acid & Cleaning"],
      ["why aluminized steel is preferred for brownies", "Why Aluminized Steel Excels at Brownies, Bars, and Cookies"],
      ["thermal conductivity chart for 6 bakeware materials", "Thermal Conductivity Chart: Aluminum, Copper, Steel, Glass & Silicone"],
      ["how pan material changes cake dome and rise", "How Pan Material Changes Cake Dome Height and Side-Crust Thickness"],
      ["ceramic vs glass for fruit crisps and cobblers", "Ceramic vs. Glass Bakeware for Fruit Crisps, Cobblers & Bread Pudding"],
      ["does pan gauge thickness prevent oven warping", "Why Pan Gauge Thickness Matters: 16-Gauge vs. Thin Stamped Pans"],
      ["silicone muffin cups vs metal tin browning test", "Silicone vs. Metal Bakeware: Side-by-Side Crust Browning Test"],
      ["how to prevent carryover baking in heavy glass", "Stopping Carryover Baking in Glass and Ceramic Dishes"],
    ],
  },
  {
    cluster: "baking-scaling-tools",
    transCount: 130,
    infoCount: 8,
    subjects: [
      "0.1g digital baking kitchen scale",
      "hanging stainless oven thermometer",
      "fabric cake baking strips for level layers",
      "precut 9 inch parchment paper rounds",
      "9x13 precut parchment baking sheets",
      "instant read digital cake thermometer",
      "glass liquid measuring cup with ml",
      "stainless steel nested measuring cups",
      "adjustable stainless cake ring mold",
      "silicone pastry mat with pan size rings",
      "offset icing spatula and cake leveler",
      "dough scraper with inch ruler markings",
      "fine mesh flour sifter and scale kit",
    ],
    modifiers: [
      "best for fractional pan scaling",
      "precision gram accuracy buyer guide",
      "for preventing domed cake tops",
      "for oven hot spot calibration",
      "for quick pan prep and clean release",
      "for checking internal crumb doneness",
      "for dividing batter by weight",
      "for metric to US cup conversions",
      "durable dishwasher safe review",
      "home bakery workflow essentials",
    ],
    infoTopics: [
      ["how to scale eggs when multiplying a recipe by 1.5x", "How to Scale Eggs Accurately for 0.5x, 0.75x, and 1.5x Pan Swaps"],
      ["measuring batter by weight vs cups when splitting pans", "Dividing Cake Batter by Grams vs. Volume for Equal Layer Height"],
      ["why oven thermometers save scaled pan bakes", "Why a \$10 Oven Thermometer Prevents Failed Pan Conversions"],
      ["do fabric cake strips actually flatten cake domes", "How Fabric Cake Strips Work (And When to Skip Them on Small Pans)"],
      ["converting volumetric cups to grams for pan scaling", "Volume-to-Gram Flour & Sugar Chart for Fractional Pan Scaling"],
      ["internal cake temperatures for doneness across pan sizes", "Internal Cake Doneness Temperatures (Why Toothpicks Fail on Deep Pans)"],
      ["how to calculate pan surface area in 10 seconds", "The 10-Second Surface Area Formula for Any Round or Rectangular Pan"],
      ["adjusting baking powder when scaling up a cake", "Do You Scale Leaveners Linearly When Doubling a Cake Pan?"],
    ],
  },
  {
    cluster: "oven-compact-bakeware",
    transCount: 130,
    infoCount: 8,
    subjects: [
      "6 inch air fryer cake pan",
      "7 inch square air fryer baking pan",
      "toaster oven 9x7 baking sheet",
      "compact 6 inch springform for air fryer",
      "stackable 5 piece small batch bakeware",
      "two person 6x6 square brownie pan",
      "countertop convection oven loaf pan",
      "6 inch silicone air fryer cake barrel",
      "mini 5 inch cast iron skillet baker",
      "rv and studio apartment bakeware set",
      "quarter sheet cooling rack and pan",
      "4 cup mini bundt pan for toaster oven",
      "small batch 6 inch deep dish pizza pan",
    ],
    modifiers: [
      "best for 5 to 8 quart air fryers",
      "for breville and countertop toaster ovens",
      "for baking for one or two people",
      "compact nesting storage buyer guide",
      "even airflow small basket review",
      "for scaling down 9 inch recipes",
      "lightweight rust proof review",
      "for crispy small batch bars",
      "high heat convection safe guide",
      "dorm and small kitchen essentials",
    ],
    infoTopics: [
      ["how to convert oven cake recipes for an air fryer", "How to Convert Standard Oven Cake Recipes for a 6-Inch Air Fryer Pan"],
      ["best pan sizes for standard countertop toaster ovens", "Which Baking Pans Fit Countertop Toaster Ovens? (Clearance Chart)"],
      ["halving a 9 inch cake for a 6 inch small batch pan", "Halving a 9-Inch Cake Recipe for a 6-Inch Small-Batch Pan"],
      ["air fryer convection fan bake time reduction rule", "The Air Fryer Convection Rule: Lower Temp 25°F & Check Early"],
      ["why 6 inch pans bake taller in small ovens", "Why 6-Inch Pans Rise Differently in Compact Convection Ovens"],
      ["two person baking conversion chart for small pans", "Small-Batch Baking Chart: Scaling 9x13 Recipes for Two People"],
      ["airflow clearance needed around toaster oven pans", "Oven Wall Clearance Rules for Toaster Ovens & Air Fryer Baskets"],
      ["silicone vs metal pans inside basket air fryers", "Silicone vs. Metal Pans Inside Basket Air Fryers: Airflow Test"],
    ],
  },
];

const VISUAL_SETTINGS = [
  "bright sunlit American home kitchen island with butcher-block countertop",
  "rustic marble pastry counter beside a tall bakery window",
  "modern farmhouse kitchen table with linen apron and cooling rack",
  "minimalist quartz kitchen prep counter with stainless steel oven door behind",
  "warm oak dining table with freshly baked golden sponge cake and whisk",
  "clean studio culinary bench with flour dusting and measuring spoons",
  "cozy cottage kitchen windowsill with natural morning daylight",
  "sleek contemporary kitchen counter with slate tile backsplash",
];

const VISUAL_LIGHTING = [
  "soft diffused morning daylight",
  "crisp overcast north-facing window light",
  "warm late-afternoon golden kitchen light",
  "bright balanced studio culinary daylight",
];

const VISUAL_PALETTES = [
  "warm copper, brushed aluminum, and cream linen",
  "golden crust amber, dark espresso wood, and ivory",
  "clear borosilicate glass, warm walnut, and sage towel",
  "terracotta silicone, matte steel, and parchment beige",
];

const VISUAL_ANGLES = [
  "45-degree editorial three-quarter angle",
  "clean overhead flat-lay perspective",
  "low-angle eye-level close-up highlighting pan wall depth",
  "angled side-by-side comparison shot showing two pan sizes",
];

const items = [];
let globalIndex = 1;

for (const cfg of CLUSTER_CONFIGS) {
  const clusterTransItems = [];

  // Build exact transCount unique transactional items
  let t = 0;
  for (let sIdx = 0; sIdx < cfg.subjects.length && t < cfg.transCount; sIdx++) {
    for (let mIdx = 0; mIdx < cfg.modifiers.length && t < cfg.transCount; mIdx++) {
      const subj = cfg.subjects[sIdx];
      const mod = cfg.modifiers[mIdx];
      const primaryKeyword = `best ${subj} ${mod}`;
      const slug = slugify(`${subj}-${mod}`);
      const title = `Best ${subj.replace(/\b\w/g, (c) => c.toUpperCase())} (${mod.replace(/\b\w/g, (c) => c.toUpperCase())})`;
      const visualBrief = `Editorial photograph of ${subj} (${mod}) on a ${
        VISUAL_SETTINGS[(globalIndex + sIdx) % VISUAL_SETTINGS.length]
      }, ${VISUAL_LIGHTING[(globalIndex + mIdx) % VISUAL_LIGHTING.length]}, palette of ${
        VISUAL_PALETTES[(sIdx + mIdx) % VISUAL_PALETTES.length]
      }, ${VISUAL_ANGLES[(globalIndex + t) % VISUAL_ANGLES.length]}.`;

      const entry = {
        id: `bps-${String(globalIndex).padStart(4, "0")}`,
        type: "transactional",
        cluster: cfg.cluster,
        slug,
        primaryKeyword,
        searchIntentSummary: `Commercial buyer comparison for ${primaryKeyword} with side-by-side pan dimensions, material heat transfer, and Amazon picks.`,
        title,
        targetTransactionalSlug: slug,
        amazonProductFocus: subj,
        targetWords: "1200-1800",
        minWords: 1100,
        requiresImage: true,
        uniqueVisualBrief: visualBrief,
        status: "pending",
      };
      clusterTransItems.push(entry);
      items.push(entry);
      globalIndex++;
      t++;
    }
  }

  // Build exact infoCount unique informational items
  for (let i = 0; i < cfg.infoCount; i++) {
    const [kw, title] = cfg.infoTopics[i];
    const slug = slugify(kw);
    const targetTrans = clusterTransItems[i % clusterTransItems.length];
    items.push({
      id: `bps-${String(globalIndex).padStart(4, "0")}`,
      type: "informational",
      cluster: cfg.cluster,
      slug,
      primaryKeyword: kw,
      searchIntentSummary: `Educational pan-conversion guide explaining ${kw} with surface area math, batter depth table, and oven timing.`,
      title,
      targetTransactionalSlug: targetTrans.slug,
      amazonProductFocus: targetTrans.amazonProductFocus,
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
      status: "pending",
    });
    globalIndex++;
  }
}

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
// Compact 1-line-per-object format to save tokens
const lines = ["[", ...items.map((it, i) => `  ${JSON.stringify(it)}${i < items.length - 1 ? "," : ""}`), "]"];
fs.writeFileSync(OUT_PATH, lines.join("\n") + "\n", "utf8");

const transTotal = items.filter((i) => i.type === "transactional").length;
const infoTotal = items.filter((i) => i.type === "informational").length;
console.log(`Generated ${OUT_PATH}: ${items.length} total (${transTotal} transactional, ${infoTotal} informational).`);
