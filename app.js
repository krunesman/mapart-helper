/* ==========================================================================
   1. MINECRAFT JAVA 1.21+ COMPLETE 61 MAP BASE COLORS
   ========================================================================== */
const SHADE_MULTIPLIERS = [180 / 255, 220 / 255, 255 / 255];
const SHADE_NAMES = ['Dark (South Slope)', 'Normal (Flat)', 'Bright (North Slope)'];

const GRAVITY_BLOCKS = new Set([
  'minecraft:sand',
  'minecraft:red_sand',
  'minecraft:gravel',
  'minecraft:white_concrete_powder',
  'minecraft:orange_concrete_powder',
  'minecraft:magenta_concrete_powder',
  'minecraft:light_blue_concrete_powder',
  'minecraft:yellow_concrete_powder',
  'minecraft:lime_concrete_powder',
  'minecraft:pink_concrete_powder',
  'minecraft:gray_concrete_powder',
  'minecraft:light_gray_concrete_powder',
  'minecraft:cyan_concrete_powder',
  'minecraft:purple_concrete_powder',
  'minecraft:blue_concrete_powder',
  'minecraft:brown_concrete_powder',
  'minecraft:green_concrete_powder',
  'minecraft:red_concrete_powder',
  'minecraft:black_concrete_powder',
  'minecraft:dragon_egg',
  'minecraft:anvil'
]);

const NON_SOLID_OR_CARPET_BLOCKS = new Set([
  'minecraft:cobweb',
  'minecraft:water',
  'minecraft:moss_carpet',
  'minecraft:white_carpet',
  'minecraft:orange_carpet',
  'minecraft:magenta_carpet',
  'minecraft:light_blue_carpet',
  'minecraft:yellow_carpet',
  'minecraft:lime_carpet',
  'minecraft:pink_carpet',
  'minecraft:gray_carpet',
  'minecraft:light_gray_carpet',
  'minecraft:cyan_carpet',
  'minecraft:purple_carpet',
  'minecraft:blue_carpet',
  'minecraft:brown_carpet',
  'minecraft:green_carpet',
  'minecraft:red_carpet',
  'minecraft:black_carpet',
  'minecraft:glow_lichen',
  'minecraft:white_candle',
  'minecraft:snow',
  'minecraft:heavy_weighted_pressure_plate',
  'minecraft:light_weighted_pressure_plate',
  'minecraft:stone_pressure_plate',
  'minecraft:polished_blackstone_pressure_plate',
  'minecraft:oak_pressure_plate',
  'minecraft:spruce_pressure_plate',
  'minecraft:birch_pressure_plate',
  'minecraft:jungle_pressure_plate',
  'minecraft:acacia_pressure_plate',
  'minecraft:dark_oak_pressure_plate',
  'minecraft:mangrove_pressure_plate',
  'minecraft:cherry_pressure_plate',
  'minecraft:bamboo_pressure_plate',
  'minecraft:crimson_pressure_plate',
  'minecraft:warped_pressure_plate'
]);

const MAP_COLORS = [
  { id: 1, name: 'Grass', rgb: [127, 178, 56], blocks: ['minecraft:grass_block', 'minecraft:slime_block'] },
  { id: 2, name: 'Sand', rgb: [247, 233, 163], blocks: ['minecraft:sand', 'minecraft:sandstone', 'minecraft:sandstone_slab', 'minecraft:birch_log', 'minecraft:birch_planks', 'minecraft:birch_slab', 'minecraft:glowstone', 'minecraft:end_stone', 'minecraft:end_stone_bricks', 'minecraft:end_stone_brick_slab', 'minecraft:bone_block', 'minecraft:birch_pressure_plate', 'minecraft:ochre_froglight'] },
  { id: 3, name: 'Wool (Cobweb)', rgb: [199, 199, 199], blocks: ['minecraft:cobweb', 'minecraft:mushroom_stem', 'minecraft:white_candle'] },
  { id: 4, name: 'Fire', rgb: [255, 0, 0], blocks: ['minecraft:tnt', 'minecraft:redstone_block'] },
  { id: 5, name: 'Ice', rgb: [160, 160, 255], blocks: ['minecraft:ice', 'minecraft:packed_ice', 'minecraft:blue_ice'] },
  { id: 6, name: 'Metal', rgb: [167, 167, 167], blocks: ['minecraft:iron_block', 'minecraft:iron_trapdoor', 'minecraft:heavy_weighted_pressure_plate', 'minecraft:brewing_stand'] },
  { id: 7, name: 'Plant', rgb: [0, 124, 0], blocks: ['minecraft:oak_leaves', 'minecraft:spruce_leaves', 'minecraft:birch_leaves', 'minecraft:jungle_leaves', 'minecraft:acacia_leaves', 'minecraft:dark_oak_leaves', 'minecraft:azalea_leaves', 'minecraft:bamboo_block', 'minecraft:moss_carpet'] },
  { id: 8, name: 'Snow', rgb: [255, 255, 255], blocks: ['minecraft:white_wool', 'minecraft:white_carpet', 'minecraft:white_stained_glass', 'minecraft:white_concrete', 'minecraft:white_concrete_powder', 'minecraft:white_glazed_terracotta', 'minecraft:snow_block', 'minecraft:snow'] },
  { id: 9, name: 'Clay', rgb: [164, 168, 184], blocks: ['minecraft:clay', 'minecraft:infested_stone'] },
  { id: 10, name: 'Dirt', rgb: [151, 109, 77], blocks: ['minecraft:jungle_log', 'minecraft:jungle_planks', 'minecraft:jungle_slab', 'minecraft:dirt', 'minecraft:coarse_dirt', 'minecraft:rooted_dirt', 'minecraft:jukebox', 'minecraft:granite', 'minecraft:granite_slab', 'minecraft:jungle_pressure_plate', 'minecraft:packed_mud'] },
  { id: 11, name: 'Stone', rgb: [112, 112, 112], blocks: ['minecraft:cobblestone', 'minecraft:cobblestone_slab', 'minecraft:mossy_cobblestone', 'minecraft:mossy_cobblestone_slab', 'minecraft:stone', 'minecraft:stone_slab', 'minecraft:smooth_stone_slab', 'minecraft:stone_bricks', 'minecraft:stone_brick_slab', 'minecraft:andesite', 'minecraft:andesite_slab', 'minecraft:bedrock', 'minecraft:gravel', 'minecraft:stone_pressure_plate'] },
  { id: 12, name: 'Water', rgb: [64, 64, 255], blocks: ['minecraft:water'] },
  { id: 13, name: 'Wood', rgb: [143, 119, 72], blocks: ['minecraft:oak_log', 'minecraft:oak_planks', 'minecraft:oak_slab', 'minecraft:crafting_table', 'minecraft:oak_pressure_plate'] },
  { id: 14, name: 'Quartz', rgb: [255, 252, 245], blocks: ['minecraft:diorite', 'minecraft:diorite_slab', 'minecraft:quartz_block', 'minecraft:quartz_slab', 'minecraft:sea_lantern'] },
  { id: 15, name: 'Color Orange', rgb: [216, 127, 51], blocks: ['minecraft:orange_wool', 'minecraft:orange_carpet', 'minecraft:orange_stained_glass', 'minecraft:orange_concrete', 'minecraft:orange_concrete_powder', 'minecraft:orange_glazed_terracotta', 'minecraft:pumpkin', 'minecraft:acacia_log', 'minecraft:acacia_planks', 'minecraft:acacia_slab', 'minecraft:red_sand', 'minecraft:red_sandstone', 'minecraft:red_sandstone_slab', 'minecraft:terracotta', 'minecraft:honey_block', 'minecraft:honeycomb_block', 'minecraft:raw_copper_block', 'minecraft:waxed_copper_block', 'minecraft:waxed_cut_copper_slab', 'minecraft:acacia_pressure_plate'] },
  { id: 16, name: 'Color Magenta', rgb: [178, 76, 216], blocks: ['minecraft:magenta_wool', 'minecraft:magenta_carpet', 'minecraft:magenta_stained_glass', 'minecraft:magenta_concrete', 'minecraft:magenta_concrete_powder', 'minecraft:magenta_glazed_terracotta', 'minecraft:purpur_block', 'minecraft:purpur_slab'] },
  { id: 17, name: 'Color Light Blue', rgb: [102, 153, 216], blocks: ['minecraft:light_blue_wool', 'minecraft:light_blue_carpet', 'minecraft:light_blue_stained_glass', 'minecraft:light_blue_concrete', 'minecraft:light_blue_concrete_powder', 'minecraft:light_blue_glazed_terracotta'] },
  { id: 18, name: 'Color Yellow', rgb: [229, 229, 51], blocks: ['minecraft:yellow_wool', 'minecraft:yellow_carpet', 'minecraft:yellow_stained_glass', 'minecraft:yellow_concrete', 'minecraft:yellow_concrete_powder', 'minecraft:yellow_glazed_terracotta', 'minecraft:hay_block', 'minecraft:sponge', 'minecraft:bamboo_planks', 'minecraft:bamboo_slab', 'minecraft:bamboo_mosaic', 'minecraft:bamboo_mosaic_slab', 'minecraft:bamboo_pressure_plate'] },
  { id: 19, name: 'Color Light Green', rgb: [127, 204, 25], blocks: ['minecraft:lime_wool', 'minecraft:lime_carpet', 'minecraft:lime_stained_glass', 'minecraft:lime_concrete', 'minecraft:lime_concrete_powder', 'minecraft:lime_glazed_terracotta', 'minecraft:melon'] },
  { id: 20, name: 'Color Pink', rgb: [242, 127, 165], blocks: ['minecraft:pink_wool', 'minecraft:pink_carpet', 'minecraft:pink_stained_glass', 'minecraft:pink_concrete', 'minecraft:pink_concrete_powder', 'minecraft:pink_glazed_terracotta', 'minecraft:pearlescent_froglight', 'minecraft:cherry_leaves'] },
  { id: 21, name: 'Color Gray', rgb: [76, 76, 76], blocks: ['minecraft:gray_wool', 'minecraft:gray_carpet', 'minecraft:gray_stained_glass', 'minecraft:gray_concrete', 'minecraft:gray_concrete_powder', 'minecraft:gray_glazed_terracotta', 'minecraft:dead_tube_coral_block', 'minecraft:dead_brain_coral_block', 'minecraft:dead_bubble_coral_block', 'minecraft:dead_fire_coral_block', 'minecraft:dead_horn_coral_block', 'minecraft:tinted_glass'] },
  { id: 22, name: 'Color Light Gray', rgb: [153, 153, 153], blocks: ['minecraft:light_gray_wool', 'minecraft:light_gray_carpet', 'minecraft:light_gray_stained_glass', 'minecraft:light_gray_concrete', 'minecraft:light_gray_concrete_powder', 'minecraft:light_gray_glazed_terracotta'] },
  { id: 23, name: 'Color Cyan', rgb: [76, 127, 153], blocks: ['minecraft:cyan_wool', 'minecraft:cyan_carpet', 'minecraft:cyan_stained_glass', 'minecraft:cyan_concrete', 'minecraft:cyan_concrete_powder', 'minecraft:cyan_glazed_terracotta', 'minecraft:prismarine', 'minecraft:prismarine_slab'] },
  { id: 24, name: 'Color Purple', rgb: [127, 63, 178], blocks: ['minecraft:purple_wool', 'minecraft:purple_carpet', 'minecraft:purple_stained_glass', 'minecraft:purple_concrete', 'minecraft:purple_concrete_powder', 'minecraft:purple_glazed_terracotta', 'minecraft:mycelium', 'minecraft:amethyst_block'] },
  { id: 25, name: 'Color Blue', rgb: [51, 76, 178], blocks: ['minecraft:blue_wool', 'minecraft:blue_carpet', 'minecraft:blue_stained_glass', 'minecraft:blue_concrete', 'minecraft:blue_concrete_powder', 'minecraft:blue_glazed_terracotta'] },
  { id: 26, name: 'Color Brown', rgb: [102, 76, 51], blocks: ['minecraft:brown_wool', 'minecraft:brown_carpet', 'minecraft:brown_stained_glass', 'minecraft:brown_concrete', 'minecraft:brown_concrete_powder', 'minecraft:brown_glazed_terracotta', 'minecraft:dark_oak_log', 'minecraft:dark_oak_planks', 'minecraft:dark_oak_slab', 'minecraft:soul_sand', 'minecraft:soul_soil', 'minecraft:dark_oak_pressure_plate'] },
  { id: 27, name: 'Color Green', rgb: [102, 127, 51], blocks: ['minecraft:green_wool', 'minecraft:green_carpet', 'minecraft:green_stained_glass', 'minecraft:green_concrete', 'minecraft:green_concrete_powder', 'minecraft:green_glazed_terracotta', 'minecraft:dried_kelp_block'] },
  { id: 28, name: 'Color Red', rgb: [153, 51, 51], blocks: ['minecraft:red_wool', 'minecraft:red_carpet', 'minecraft:red_stained_glass', 'minecraft:red_concrete', 'minecraft:red_concrete_powder', 'minecraft:red_glazed_terracotta', 'minecraft:bricks', 'minecraft:brick_slab', 'minecraft:nether_wart_block', 'minecraft:shroomlight', 'minecraft:mangrove_log', 'minecraft:mangrove_planks', 'minecraft:mangrove_slab', 'minecraft:mangrove_pressure_plate'] },
  { id: 29, name: 'Color Black', rgb: [25, 25, 25], blocks: ['minecraft:black_wool', 'minecraft:black_carpet', 'minecraft:black_stained_glass', 'minecraft:black_concrete', 'minecraft:black_concrete_powder', 'minecraft:black_glazed_terracotta', 'minecraft:coal_block', 'minecraft:obsidian', 'minecraft:crying_obsidian', 'minecraft:blackstone', 'minecraft:blackstone_slab', 'minecraft:basalt', 'minecraft:netherite_block', 'minecraft:polished_blackstone_pressure_plate', 'minecraft:sculk', 'minecraft:sculk_catalyst', 'minecraft:sculk_shrieker'] },
  { id: 30, name: 'Gold', rgb: [250, 238, 77], blocks: ['minecraft:gold_block', 'minecraft:light_weighted_pressure_plate', 'minecraft:raw_gold_block'] },
  { id: 31, name: 'Diamond', rgb: [92, 219, 213], blocks: ['minecraft:diamond_block', 'minecraft:prismarine_bricks', 'minecraft:prismarine_brick_slab', 'minecraft:dark_prismarine', 'minecraft:dark_prismarine_slab', 'minecraft:beacon'] },
  { id: 32, name: 'Lapis', rgb: [74, 128, 255], blocks: ['minecraft:lapis_block'] },
  { id: 33, name: 'Emerald', rgb: [0, 217, 58], blocks: ['minecraft:emerald_block'] },
  { id: 34, name: 'Podzol', rgb: [129, 86, 49], blocks: ['minecraft:spruce_log', 'minecraft:spruce_planks', 'minecraft:spruce_slab', 'minecraft:podzol', 'minecraft:spruce_pressure_plate', 'minecraft:mangrove_roots'] },
  { id: 35, name: 'Nether', rgb: [112, 2, 0], blocks: ['minecraft:netherrack', 'minecraft:nether_bricks', 'minecraft:nether_brick_slab', 'minecraft:magma_block', 'minecraft:red_nether_bricks', 'minecraft:red_nether_brick_slab'] },
  { id: 36, name: 'Terracotta White', rgb: [209, 177, 161], blocks: ['minecraft:white_terracotta', 'minecraft:calcite', 'minecraft:cherry_planks', 'minecraft:cherry_slab', 'minecraft:cherry_log', 'minecraft:stripped_cherry_log', 'minecraft:cherry_pressure_plate'] },
  { id: 37, name: 'Terracotta Orange', rgb: [159, 82, 36], blocks: ['minecraft:orange_terracotta', 'minecraft:smooth_red_sandstone'] },
  { id: 38, name: 'Terracotta Magenta', rgb: [149, 87, 108], blocks: ['minecraft:magenta_terracotta'] },
  { id: 39, name: 'Terracotta Light Blue', rgb: [112, 108, 138], blocks: ['minecraft:light_blue_terracotta'] },
  { id: 40, name: 'Terracotta Yellow', rgb: [186, 133, 36], blocks: ['minecraft:yellow_terracotta'] },
  { id: 41, name: 'Terracotta Light Green', rgb: [103, 117, 53], blocks: ['minecraft:lime_terracotta'] },
  { id: 42, name: 'Terracotta Pink', rgb: [160, 77, 78], blocks: ['minecraft:pink_terracotta', 'minecraft:stripped_cherry_wood'] },
  { id: 43, name: 'Terracotta Gray', rgb: [57, 41, 35], blocks: ['minecraft:gray_terracotta', 'minecraft:tuff', 'minecraft:cherry_wood'] },
  { id: 44, name: 'Terracotta Light Gray', rgb: [135, 107, 98], blocks: ['minecraft:light_gray_terracotta', 'minecraft:waxed_exposed_copper', 'minecraft:waxed_exposed_cut_copper_slab', 'minecraft:mud_bricks', 'minecraft:mud_brick_slab'] },
  { id: 45, name: 'Terracotta Cyan', rgb: [87, 92, 92], blocks: ['minecraft:cyan_terracotta', 'minecraft:mud'] },
  { id: 46, name: 'Terracotta Purple', rgb: [122, 73, 88], blocks: ['minecraft:purple_terracotta'] },
  { id: 47, name: 'Terracotta Blue', rgb: [76, 62, 92], blocks: ['minecraft:blue_terracotta'] },
  { id: 48, name: 'Terracotta Brown', rgb: [76, 50, 35], blocks: ['minecraft:brown_terracotta', 'minecraft:dripstone_block', 'minecraft:pointed_dripstone'] },
  { id: 49, name: 'Terracotta Green', rgb: [76, 82, 42], blocks: ['minecraft:green_terracotta'] },
  { id: 50, name: 'Terracotta Red', rgb: [142, 60, 46], blocks: ['minecraft:red_terracotta'] },
  { id: 51, name: 'Terracotta Black', rgb: [37, 22, 16], blocks: ['minecraft:black_terracotta'] },
  { id: 52, name: 'Crimson Nylium', rgb: [189, 48, 49], blocks: ['minecraft:crimson_nylium'] },
  { id: 53, name: 'Crimson Stem', rgb: [148, 63, 97], blocks: ['minecraft:crimson_stem', 'minecraft:stripped_crimson_stem', 'minecraft:crimson_planks', 'minecraft:crimson_slab', 'minecraft:crimson_pressure_plate'] },
  { id: 54, name: 'Crimson Hyphae', rgb: [92, 25, 29], blocks: ['minecraft:crimson_hyphae', 'minecraft:stripped_crimson_hyphae'] },
  { id: 55, name: 'Warped Nylium', rgb: [22, 126, 134], blocks: ['minecraft:warped_nylium', 'minecraft:waxed_oxidized_copper', 'minecraft:waxed_oxidized_cut_copper_slab'] },
  { id: 56, name: 'Warped Stem', rgb: [58, 142, 140], blocks: ['minecraft:warped_stem', 'minecraft:stripped_warped_stem', 'minecraft:warped_planks', 'minecraft:warped_slab', 'minecraft:waxed_weathered_copper', 'minecraft:waxed_weathered_cut_copper_slab', 'minecraft:warped_pressure_plate'] },
  { id: 57, name: 'Warped Hyphae', rgb: [86, 44, 62], blocks: ['minecraft:warped_hyphae', 'minecraft:stripped_warped_hyphae'] },
  { id: 58, name: 'Warped Wart Block', rgb: [20, 180, 133], blocks: ['minecraft:warped_wart_block'] },
  { id: 59, name: 'Deepslate', rgb: [100, 100, 100], blocks: ['minecraft:deepslate', 'minecraft:cobbled_deepslate', 'minecraft:cobbled_deepslate_slab', 'minecraft:polished_deepslate'] },
  { id: 60, name: 'Raw Iron', rgb: [216, 175, 147], blocks: ['minecraft:raw_iron_block'] },
  { id: 61, name: 'Glow Lichen', rgb: [127, 167, 150], blocks: ['minecraft:glow_lichen', 'minecraft:verdant_froglight'] }
];

/* ==========================================================================
   LAG FIX: PRECOMPUTED PALETTE LAB/OKLAB + BLOB WEB WORKER
   ========================================================================== */
const PRECOMPUTED_SHADES = MAP_COLORS.map(mc => {
  return [0, 1, 2].map(s => {
    const rgb = [
      Math.round(mc.rgb[0] * SHADE_MULTIPLIERS[s]),
      Math.round(mc.rgb[1] * SHADE_MULTIPLIERS[s]),
      Math.round(mc.rgb[2] * SHADE_MULTIPLIERS[s])
    ];
    let sr = rgb[0] / 255, sg = rgb[1] / 255, sb = rgb[2] / 255;
    sr = sr > 0.04045 ? Math.pow((sr + 0.055) / 1.055, 2.4) : sr / 12.92;
    sg = sg > 0.04045 ? Math.pow((sg + 0.055) / 1.055, 2.4) : sg / 12.92;
    sb = sb > 0.04045 ? Math.pow((sb + 0.055) / 1.055, 2.4) : sb / 12.92;

    let x = (sr * 0.4124564 + sg * 0.3575761 + sb * 0.1804375) / 0.95047;
    let y = (sr * 0.2126729 + sg * 0.7151522 + sb * 0.0721750) / 1.00000;
    let z = (sr * 0.0193339 + sg * 0.1191920 + sb * 0.9503041) / 1.08883;
    x = x > 0.008856 ? Math.cbrt(x) : (7.787 * x) + 16 / 116;
    y = y > 0.008856 ? Math.cbrt(y) : (7.787 * y) + 16 / 116;
    z = z > 0.008856 ? Math.cbrt(z) : (7.787 * z) + 16 / 116;
    const L = (116 * y) - 16;
    const a = 500 * (x - y);
    const B = 200 * (y - z);

    const l = Math.cbrt(0.4122214708 * sr + 0.5363325363 * sg + 0.0514459929 * sb);
    const m = Math.cbrt(0.2119034982 * sr + 0.6806995451 * sg + 0.1073969566 * sb);
    const s2 = Math.cbrt(0.0883024619 * sr + 0.2817188376 * sg + 0.6299787005 * sb);
    const oL = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s2;
    const oa = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s2;
    const ob = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s2;

    return { rgb, L, a, B, oL, oa, ob };
  });
});

let quantizeWorker = null;
let quantizeJobCounter = 0;
let preprocessCanvas = null;

function getQuantizeWorker() {
  if (quantizeWorker) return quantizeWorker;

  const workerCode = `
    const rad2deg = 180 / Math.PI;
    const deg2rad = Math.PI / 180;

    function rgbToLabW(r, g, b) {
      let sr = r / 255, sg = g / 255, sb = b / 255;
      sr = sr > 0.04045 ? Math.pow((sr + 0.055) / 1.055, 2.4) : sr / 12.92;
      sg = sg > 0.04045 ? Math.pow((sg + 0.055) / 1.055, 2.4) : sg / 12.92;
      sb = sb > 0.04045 ? Math.pow((sb + 0.055) / 1.055, 2.4) : sb / 12.92;
      let x = (sr * 0.4124564 + sg * 0.3575761 + sb * 0.1804375) / 0.95047;
      let y = (sr * 0.2126729 + sg * 0.7151522 + sb * 0.0721750) / 1.00000;
      let z = (sr * 0.0193339 + sg * 0.1191920 + sb * 0.9503041) / 1.08883;
      x = x > 0.008856 ? Math.cbrt(x) : (7.787 * x) + 16 / 116;
      y = y > 0.008856 ? Math.cbrt(y) : (7.787 * y) + 16 / 116;
      z = z > 0.008856 ? Math.cbrt(z) : (7.787 * z) + 16 / 116;
      return [(116 * y) - 16, 500 * (x - y), 200 * (y - z)];
    }

    function rgbToOklabW(r, g, b) {
      let lr = r / 255, lg = g / 255, lb = b / 255;
      lr = lr > 0.04045 ? Math.pow((lr + 0.055) / 1.055, 2.4) : lr / 12.92;
      lg = lg > 0.04045 ? Math.pow((lg + 0.055) / 1.055, 2.4) : lg / 12.92;
      lb = lb > 0.04045 ? Math.pow((lb + 0.055) / 1.055, 2.4) : lb / 12.92;
      const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
      const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
      const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
      return [
        0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
        1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
        0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
      ];
    }

    function ciede2000DistSqW(L1, a1, b1, L2, a2, b2) {
      const C1 = Math.hypot(a1, b1);
      const C2 = Math.hypot(a2, b2);
      const Cbar = 0.5 * (C1 + C2);
      const Cbar7 = Math.pow(Cbar, 7);
      const G = 0.5 * (1 - Math.sqrt(Cbar7 / (Cbar7 + 6103515625)));
      const a1p = (1 + G) * a1;
      const a2p = (1 + G) * a2;
      const C1p = Math.hypot(a1p, b1);
      const C2p = Math.hypot(a2p, b2);
      let h1p = (b1 === 0 && a1p === 0) ? 0 : Math.atan2(b1, a1p) * rad2deg;
      if (h1p < 0) h1p += 360;
      let h2p = (b2 === 0 && a2p === 0) ? 0 : Math.atan2(b2, a2p) * rad2deg;
      if (h2p < 0) h2p += 360;
      const dLp = L2 - L1;
      const dCp = C2p - C1p;
      let dhp = 0;
      if (C1p * C2p !== 0) {
        const diff = h2p - h1p;
        if (Math.abs(diff) <= 180) dhp = diff;
        else if (diff > 180) dhp = diff - 360;
        else dhp = diff + 360;
      }
      const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin(0.5 * dhp * deg2rad);
      const Lbarp = 0.5 * (L1 + L2);
      const Cbarp = 0.5 * (C1p + C2p);
      let hbarp = 0.5 * (h1p + h2p);
      if (C1p * C2p !== 0) {
        if (Math.abs(h1p - h2p) <= 180) hbarp = 0.5 * (h1p + h2p);
        else if (h1p + h2p < 360) hbarp = 0.5 * (h1p + h2p + 360);
        else hbarp = 0.5 * (h1p + h2p - 360);
      }
      const T =
        1 -
        0.17 * Math.cos((hbarp - 30) * deg2rad) +
        0.24 * Math.cos((2 * hbarp) * deg2rad) +
        0.32 * Math.cos((3 * hbarp + 6) * deg2rad) -
        0.20 * Math.cos((4 * hbarp - 63) * deg2rad);
      const dTheta = 30 * Math.exp(-Math.pow((hbarp - 275) / 25, 2));
      const Cbarp7 = Math.pow(Cbarp, 7);
      const RC = 2 * Math.sqrt(Cbarp7 / (Cbarp7 + 6103515625));
      const Lbarp50Sq = Math.pow(Lbarp - 50, 2);
      const SL = 1 + (0.015 * Lbarp50Sq) / Math.sqrt(20 + Lbarp50Sq);
      const SC = 1 + 0.045 * Cbarp;
      const SH = 1 + 0.015 * Cbarp * T;
      const RT = -Math.sin(2 * dTheta * deg2rad) * RC;
      const tL = dLp / SL;
      const tC = dCp / SC;
      const tH = dHp / SH;
      return tL * tL + tC * tC + tH * tH + RT * tC * tH;
    }

    self.onmessage = function(ev) {
      const { jobId, width, height, rgba, entries, metric, dither, strength } = ev.data;
      const totalPixels = width * height;
      const buffer = new Int16Array(totalPixels);
      buffer.fill(-1);

      if (!entries || entries.length === 0) {
        self.postMessage({ jobId, buffer }, [buffer.buffer]);
        return;
      }

      const cache = new Map();
      function getClosest(r, g, b) {
        const key = (r << 16) | (g << 8) | b;
        const cached = cache.get(key);
        if (cached) return cached;

        let best = entries[0];
        let bestDist = Infinity;
        let tLab = null, tOk = null;
        if (metric === 'lab' || metric === 'ciede2000') tLab = rgbToLabW(r, g, b);
        else if (metric === 'oklab') tOk = rgbToOklabW(r, g, b);

        for (let i = 0; i < entries.length; i++) {
          const e = entries[i];
          let dist;
          if (metric === 'ciede2000') {
            dist = ciede2000DistSqW(tLab[0], tLab[1], tLab[2], e.L, e.a, e.B);
          } else if (metric === 'oklab') {
            const dL = tOk[0] - e.oL, da = tOk[1] - e.oa, db = tOk[2] - e.ob;
            dist = dL * dL + da * da + db * db;
          } else if (metric === 'lab') {
            const dL = tLab[0] - e.L, da = tLab[1] - e.a, db = tLab[2] - e.B;
            dist = dL * dL + da * da + db * db;
          } else if (metric === 'redmean') {
            const rmean = (r + e.r) * 0.5;
            const dr = r - e.r, dg = g - e.g, db = b - e.b;
            dist = (((512 + rmean) * dr * dr) >> 8) + 4 * dg * dg + (((767 - rmean) * db * db) >> 8);
          } else {
            const dr = r - e.r, dg = g - e.g, db = b - e.b;
            dist = dr * dr + dg * dg + db * db;
          }
          if (dist < bestDist) {
            bestDist = dist;
            best = e;
          }
        }
        cache.set(key, best);
        return best;
      }

      const work = new Float32Array(totalPixels * 3);
      for (let i = 0; i < totalPixels; i++) {
        work[i * 3] = rgba[i * 4];
        work[i * 3 + 1] = rgba[i * 4 + 1];
        work[i * 3 + 2] = rgba[i * 4 + 2];
      }

      const bayer4 = [
        [ 0,  8,  2, 10],
        [12,  4, 14,  6],
        [ 3, 11,  1,  9],
        [15,  7, 13,  5]
      ];

      function diffuse(x, y, dx, dy, factor) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
          const nIdx = ny * width + nx;
          if (rgba[nIdx * 4 + 3] >= 128) {
            work[nIdx * 3] += errR * factor;
            work[nIdx * 3 + 1] += errG * factor;
            work[nIdx * 3 + 2] += errB * factor;
          }
        }
      }

      var errR = 0, errG = 0, errB = 0;

      for (let y = 0; y < height; y++) {
        const serpentine = (dither === 'floyd_serpentine' && (y & 1) === 1);
        const startX = serpentine ? width - 1 : 0;
        const endX = serpentine ? -1 : width;
        const stepX = serpentine ? -1 : 1;
        const dir = serpentine ? -1 : 1;

        for (let x = startX; x !== endX; x += stepX) {
          const idx = y * width + x;
          if (rgba[idx * 4 + 3] < 128) {
            buffer[idx] = -1;
            continue;
          }

          let r = work[idx * 3];
          let g = work[idx * 3 + 1];
          let b = work[idx * 3 + 2];

          if (dither === 'bayer') {
            const threshold = ((bayer4[y & 3][x & 3] / 16) - 0.5) * 64 * strength;
            r += threshold; g += threshold; b += threshold;
          }

          r = r < 0 ? 0 : (r > 255 ? 255 : Math.round(r));
          g = g < 0 ? 0 : (g > 255 ? 255 : Math.round(g));
          b = b < 0 ? 0 : (b > 255 ? 255 : Math.round(b));

          const match = getClosest(r, g, b);
          buffer[idx] = match.encoded;

          errR = (r - match.r) * strength;
          errG = (g - match.g) * strength;
          errB = (b - match.b) * strength;

          if (dither === 'floyd' || dither === 'floyd_serpentine') {
            diffuse(x, y, 1 * dir, 0, 7 / 16);
            diffuse(x, y, -1 * dir, 1, 3 / 16);
            diffuse(x, y, 0, 1, 5 / 16);
            diffuse(x, y, 1 * dir, 1, 1 / 16);
          } else if (dither === 'jarvis') {
            diffuse(x, y, 1, 0, 7 / 48); diffuse(x, y, 2, 0, 5 / 48);
            diffuse(x, y, -2, 1, 3 / 48); diffuse(x, y, -1, 1, 5 / 48); diffuse(x, y, 0, 1, 7 / 48); diffuse(x, y, 1, 1, 5 / 48); diffuse(x, y, 2, 1, 3 / 48);
            diffuse(x, y, -2, 2, 1 / 48); diffuse(x, y, -1, 2, 3 / 48); diffuse(x, y, 0, 2, 5 / 48); diffuse(x, y, 1, 2, 3 / 48); diffuse(x, y, 2, 2, 1 / 48);
          } else if (dither === 'stucki') {
            diffuse(x, y, 1, 0, 8 / 42); diffuse(x, y, 2, 0, 4 / 42);
            diffuse(x, y, -2, 1, 2 / 42); diffuse(x, y, -1, 1, 4 / 42); diffuse(x, y, 0, 1, 8 / 42); diffuse(x, y, 1, 1, 4 / 42); diffuse(x, y, 2, 1, 2 / 42);
            diffuse(x, y, -2, 2, 1 / 42); diffuse(x, y, -1, 2, 2 / 42); diffuse(x, y, 0, 2, 4 / 42); diffuse(x, y, 1, 2, 2 / 42); diffuse(x, y, 2, 2, 1 / 42);
          } else if (dither === 'burkes') {
            diffuse(x, y, 1, 0, 8 / 32); diffuse(x, y, 2, 0, 4 / 32);
            diffuse(x, y, -2, 1, 2 / 32); diffuse(x, y, -1, 1, 4 / 32); diffuse(x, y, 0, 1, 8 / 32); diffuse(x, y, 1, 1, 4 / 32); diffuse(x, y, 2, 1, 2 / 32);
          } else if (dither === 'sierra') {
            diffuse(x, y, 1, 0, 5 / 32); diffuse(x, y, 2, 0, 3 / 32);
            diffuse(x, y, -2, 1, 2 / 32); diffuse(x, y, -1, 1, 4 / 32); diffuse(x, y, 0, 1, 5 / 32); diffuse(x, y, 1, 1, 4 / 32); diffuse(x, y, 2, 1, 2 / 32);
            diffuse(x, y, -1, 2, 2 / 32); diffuse(x, y, 0, 2, 3 / 32); diffuse(x, y, 1, 2, 2 / 32);
          } else if (dither === 'sierra_two') {
            diffuse(x, y, 1, 0, 4 / 16); diffuse(x, y, 2, 0, 3 / 16);
            diffuse(x, y, -2, 1, 1 / 16); diffuse(x, y, -1, 1, 2 / 16); diffuse(x, y, 0, 1, 3 / 16); diffuse(x, y, 1, 1, 2 / 16); diffuse(x, y, 2, 1, 1 / 16);
          } else if (dither === 'sierra_lite') {
            diffuse(x, y, 1, 0, 2 / 4);
            diffuse(x, y, -1, 1, 1 / 4);
            diffuse(x, y, 0, 1, 1 / 4);
          } else if (dither === 'atkinson') {
            const f = 1 / 8;
            diffuse(x, y, 1, 0, f); diffuse(x, y, 2, 0, f);
            diffuse(x, y, -1, 1, f); diffuse(x, y, 0, 1, f); diffuse(x, y, 1, 1, f);
            diffuse(x, y, 0, 2, f);
          }
        }
      }

      self.postMessage({ jobId, buffer }, [buffer.buffer]);
    };
  `;

  const blob = new Blob([workerCode], { type: 'application/javascript' });
  quantizeWorker = new Worker(URL.createObjectURL(blob));
  return quantizeWorker;
}

/* ==========================================================================
   2. OFFICIAL MINECRAFT 16x16 BLOCK TEXTURE LOADER (WITH SLAB/CARPET SHAPES)
   ========================================================================== */
const BLOCK_TEXTURE_CACHE = new Map();
const MC_TEX_BASE = 'https://raw.githubusercontent.com/InventivetalentDev/minecraft-assets/1.21.4/assets/minecraft/textures';

// Maps block IDs whose texture filename differs from their block ID
const TEXTURE_FILENAME_OVERRIDES = {
  grass_block: 'block/grass_block_side',
  podzol: 'block/podzol_side',
  mycelium: 'block/mycelium_side',
  crimson_nylium: 'block/crimson_nylium_side',
  warped_nylium: 'block/warped_nylium_side',
  snow_block: 'block/snow',
  snow: 'block/snow',
  quartz_block: 'block/quartz_block_side',
  sandstone: 'block/sandstone',
  red_sandstone: 'block/red_sandstone',
  smooth_red_sandstone: 'block/red_sandstone_top',
  smooth_stone_slab: 'block/smooth_stone_slab_side',
  bone_block: 'block/bone_block_side',
  hay_block: 'block/hay_block_side',
  pumpkin: 'block/pumpkin_side',
  melon: 'block/melon_side',
  tnt: 'block/tnt_side',
  crafting_table: 'block/crafting_table_front',
  jukebox: 'block/jukebox_side',
  dried_kelp_block: 'block/dried_kelp_side',
  basalt: 'block/basalt_side',
  bamboo_block: 'block/bamboo_block',
  magma_block: 'block/magma',
  water: 'block/water_still',
  ochre_froglight: 'block/ochre_froglight_side',
  pearlescent_froglight: 'block/pearlescent_froglight_side',
  verdant_froglight: 'block/verdant_froglight_side',
  sculk_catalyst: 'block/sculk_catalyst_side',
  sculk_shrieker: 'block/sculk_shrieker_side',
  pointed_dripstone: 'block/pointed_dripstone_up_tip',
  brewing_stand: 'item/brewing_stand',
  white_candle: 'item/white_candle'
};

function resolveMinecraftTexturePath(blockName) {
  if (TEXTURE_FILENAME_OVERRIDES[blockName]) {
    return TEXTURE_FILENAME_OVERRIDES[blockName];
  }
  if (blockName.endsWith('_carpet')) {
    return `block/${blockName.replace('_carpet', '_wool')}`;
  }
  if (blockName.endsWith('_slab')) {
    let base = blockName.replace('_slab', '');
    if (base === 'brick') base = 'bricks';
    else if (base === 'stone_brick') base = 'stone_bricks';
    else if (base === 'mud_brick') base = 'mud_bricks';
    else if (base === 'nether_brick') base = 'nether_bricks';
    else if (base === 'red_nether_brick') base = 'red_nether_bricks';
    else if (base === 'prismarine_brick') base = 'prismarine_bricks';
    else if (base === 'end_stone_brick') base = 'end_stone_bricks';
    else if (base === 'waxed_cut_copper') base = 'cut_copper';
    else if (base === 'waxed_exposed_cut_copper') base = 'exposed_cut_copper';
    else if (base === 'waxed_weathered_cut_copper') base = 'weathered_cut_copper';
    else if (base === 'waxed_oxidized_cut_copper') base = 'oxidized_cut_copper';
    return `block/${base}`;
  }
  if (blockName.endsWith('_pressure_plate')) {
    const base = blockName.replace('_pressure_plate', '');
    if (base === 'heavy_weighted') return 'block/iron_block';
    if (base === 'light_weighted') return 'block/gold_block';
    if (base === 'stone' || base === 'polished_blackstone') return `block/${base}`;
    return `block/${base}_planks`;
  }
  if (blockName.startsWith('waxed_')) {
    return `block/${blockName.replace('waxed_', '')}`;
  }
  return `block/${blockName}`;
}

function getBlockTextureURL(blockId) {
  if (BLOCK_TEXTURE_CACHE.has(blockId)) {
    return BLOCK_TEXTURE_CACHE.get(blockId);
  }

  const name = blockId.replace('minecraft:', '');
  const texPath = resolveMinecraftTexturePath(name);
  const remoteUrl = `${MC_TEX_BASE}/${texPath}.png`;

  // Render onto a 16x16 canvas so slabs, carpets, and pressure plates get authentic silhouette cropping
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  // Immediate fallback fill while image loads
  const owner = MAP_COLORS.find(c => c.blocks.includes(blockId));
  const rgb = owner ? owner.rgb : [130, 130, 130];
  ctx.fillStyle = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
  ctx.fillRect(0, 0, 16, 16);

  const dataUrl = canvas.toDataURL('image/png');
  BLOCK_TEXTURE_CACHE.set(blockId, dataUrl);

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    ctx.clearRect(0, 0, 16, 16);
    if (name.endsWith('_slab')) {
      // Bottom half slab silhouette
      ctx.drawImage(img, 0, 8, 16, 8, 0, 8, 16, 8);
    } else if (name.endsWith('_carpet') || name === 'snow') {
      // Thin 2px carpet / snow layer silhouette
      ctx.drawImage(img, 0, 14, 16, 2, 0, 14, 16, 2);
    } else if (name.endsWith('_pressure_plate')) {
      // Thin centered pressure plate silhouette
      ctx.drawImage(img, 1, 14, 14, 2, 1, 14, 14, 2);
    } else {
      // Full 16x16 texture (uses top 16x16 frame for animated textures like water_still)
      ctx.drawImage(img, 0, 0, 16, 16, 0, 0, 16, 16);
    }

    const finalUrl = canvas.toDataURL('image/png');
    BLOCK_TEXTURE_CACHE.set(blockId, finalUrl);

    // Hot-swap any <img> tags currently displaying this block
    document.querySelectorAll(`img[data-block-id="${blockId}"]`).forEach(el => {
      el.src = finalUrl;
    });
  };
  img.src = remoteUrl;

  return dataUrl;
}

/* ==========================================================================
   3. MODERN STUDIO PRECISION SLIDERS, RULER TICKS & SCRUBBER INPUTS
   ========================================================================== */
function toggleAccordion(headerEl) {
  headerEl.closest('.studio-accordion').classList.toggle('collapsed');
}

function updateSliderVisualFill(rangeEl) {
  const min = parseFloat(rangeEl.min) || 0;
  const max = parseFloat(rangeEl.max) || 100;
  const val = parseFloat(rangeEl.value) || 0;
  const pct = ((val - min) / (max - min)) * 100;

  if (min < 0 && max > 0) {
    const zeroPct = ((0 - min) / (max - min)) * 100;
    const start = Math.min(zeroPct, pct);
    const end = Math.max(zeroPct, pct);
    rangeEl.style.background = `linear-gradient(to right, #1c202b 0%, #1c202b ${start}%, #4f80f7 ${start}%, #4f80f7 ${end}%, #1c202b ${end}%, #1c202b 100%)`;
  } else {
    rangeEl.style.background = `linear-gradient(to right, #4f80f7 0%, #4f80f7 ${pct}%, #1c202b ${pct}%, #1c202b 100%)`;
  }
}

function setSliderValue(sliderId, rawValue, triggerRecompute = true) {
  const rangeEl = document.getElementById(sliderId);
  const numEl = document.getElementById(sliderId + 'Num');
  if (!rangeEl) return;

  const min = parseFloat(rangeEl.min);
  const max = parseFloat(rangeEl.max);
  const clamped = Math.max(min, Math.min(max, Math.round(rawValue)));

  rangeEl.value = clamped;
  if (numEl && document.activeElement !== numEl) {
    numEl.value = clamped;
  }
  updateSliderVisualFill(rangeEl);

  if (sliderId === 'brushSize') return;
  if (triggerRecompute) scheduleRecompute();
}

function initPrecisionSliders() {
  const clampFinite = (val, min, max, fallback = 0) => {
    const safeMin = Number.isFinite(min) ? min : -Infinity;
    const safeMax = Number.isFinite(max) ? max : Infinity;
    const base = Number.isFinite(val) ? Math.round(val) : fallback;
    const clamped = Math.max(safeMin, Math.min(safeMax, base));
    return Number.isFinite(clamped) ? clamped : 0;
  };

  document.querySelectorAll('.slider-scale[data-ticks]').forEach(scaleEl => {
    const block = scaleEl.closest('.slider-block');
    if (!block) return;
    const sliderId = block.dataset.sliderId;
    const rangeEl = document.getElementById(sliderId);
    const ticks = scaleEl.dataset.ticks.split(',').map(Number).filter(Number.isFinite);

    scaleEl.innerHTML = ticks.map(val => {
      const label = (val > 0 && rangeEl && parseFloat(rangeEl.min) < 0) ? `+${val}` : `${val}`;
      return `<span class="scale-tick" data-val="${val}" title="Click to set ${val}">${label}</span>`;
    }).join('');

    scaleEl.querySelectorAll('.scale-tick').forEach(tick => {
      tick.addEventListener('click', () => {
        const v = Number(tick.dataset.val);
        if (Number.isFinite(v)) setSliderValue(sliderId, v, true);
      });
    });
  });

  document.querySelectorAll('.slider-block').forEach(block => {
    const sliderId = block.dataset.sliderId;
    const rangeEl = document.getElementById(sliderId);
    const numEl = document.getElementById(sliderId + 'Num');
    if (!rangeEl) return;

    const min = parseFloat(rangeEl.min);
    const max = parseFloat(rangeEl.max);
    const defaultVal = clampFinite(parseFloat(block.dataset.default), min, max, 0);

    updateSliderVisualFill(rangeEl);

    rangeEl.addEventListener('input', () => {
      const cleanVal = clampFinite(parseFloat(rangeEl.value), min, max, defaultVal);
      rangeEl.value = String(cleanVal);
      if (numEl) {
        numEl.disabled = false;
        numEl.value = String(cleanVal);
        numEl.style.opacity = '1';
        numEl.style.color = '#e2e8f0';
      }
      updateSliderVisualFill(rangeEl);
      if (sliderId !== 'brushSize') scheduleRecompute();
    });

    rangeEl.addEventListener('dblclick', () => {
      setSliderValue(sliderId, defaultVal, true);
    });

    const titleEl = block.querySelector('.slider-title');
    if (titleEl) {
      titleEl.addEventListener('dblclick', () => {
        setSliderValue(sliderId, defaultVal, true);
      });
    }
  });

  document.querySelectorAll('.num-pill[data-scrub]').forEach(pill => {
    const targetId = pill.dataset.scrub;
    const rangeEl = document.getElementById(targetId);
    const inputEl = pill.querySelector('input');
    if (!inputEl) return;

    const min = Number.isFinite(parseFloat(pill.dataset.min))
      ? parseFloat(pill.dataset.min)
      : (rangeEl && Number.isFinite(parseFloat(rangeEl.min)) ? parseFloat(rangeEl.min) : -100);
    const max = Number.isFinite(parseFloat(pill.dataset.max))
      ? parseFloat(pill.dataset.max)
      : (rangeEl && Number.isFinite(parseFloat(rangeEl.max)) ? parseFloat(rangeEl.max) : 100);
    const step = Number.isFinite(parseFloat(pill.dataset.step)) && parseFloat(pill.dataset.step) > 0
      ? parseFloat(pill.dataset.step)
      : 1;
    const fallbackVal = clampFinite(0, min, max, 0);

    const syncInputVisuals = (val) => {
      const safe = clampFinite(val, min, max, fallbackVal);
      inputEl.disabled = false;
      inputEl.readOnly = false;
      inputEl.value = String(safe);
      inputEl.style.opacity = '1';
      inputEl.style.visibility = 'visible';
      inputEl.style.color = '#e2e8f0';
    };

    const applyValue = (nextVal) => {
      const clamped = clampFinite(Number(nextVal), min, max, fallbackVal);
      syncInputVisuals(clamped);

      if (targetId === 'mapsWidth' || targetId === 'mapsHeight') {
        handleGridResize();
      } else {
        setSliderValue(targetId, clamped, true);
      }
    };

    pill.addEventListener('wheel', e => {
      e.preventDefault();
      e.stopPropagation();

      const delta = e.deltaY < 0 ? step : -step;
      const mult = e.shiftKey ? 5 : 1;

      const fromRange = rangeEl ? parseFloat(rangeEl.value) : NaN;
      const fromInput = parseFloat(inputEl.value);
      const currentVal = Number.isFinite(fromRange)
        ? fromRange
        : (Number.isFinite(fromInput) ? fromInput : fallbackVal);

      applyValue(currentVal + delta * mult);
    }, { passive: false });

    let startX = 0;
    let startVal = fallbackVal;
    let moved = false;

    pill.addEventListener('mousedown', e => {
      if (document.activeElement === inputEl) return;
      e.preventDefault();
      startX = e.clientX;
      const parsedStart = parseFloat(inputEl.value);
      startVal = Number.isFinite(parsedStart) ? parsedStart : fallbackVal;
      moved = false;
      pill.classList.add('scrubbing');
      document.body.style.cursor = 'ew-resize';

      const onMouseMove = moveEvt => {
        const dx = moveEvt.clientX - startX;
        if (Math.abs(dx) > 2) moved = true;
        if (!moved) return;
        const sensitivity = (max - min) <= 10 ? 18 : 2;
        const deltaSteps = Math.round(dx / sensitivity) * step;
        applyValue(startVal + deltaSteps);
      };

      const onMouseUp = () => {
        pill.classList.remove('scrubbing');
        document.body.style.cursor = '';
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);

        if (!moved) {
          inputEl.focus();
          inputEl.select();
        }
      };

      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    });

    inputEl.addEventListener('input', () => {
      const trimmed = inputEl.value.trim();
      if (trimmed === '' || trimmed === '-') return;
      const parsed = parseFloat(trimmed);
      if (Number.isFinite(parsed)) {
        const clamped = clampFinite(parsed, min, max, fallbackVal);
        syncInputVisuals(clamped);
        if (targetId === 'mapsWidth' || targetId === 'mapsHeight') {
          handleGridResize();
        } else if (rangeEl) {
          rangeEl.value = String(clamped);
          updateSliderVisualFill(rangeEl);
          if (targetId !== 'brushSize') scheduleRecompute();
        }
      }
    });

    inputEl.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === 'Escape') {
        applyValue(parseFloat(inputEl.value));
        inputEl.blur();
      }
    });

    inputEl.addEventListener('blur', () => {
      applyValue(parseFloat(inputEl.value));
    });
  });
}

/* ==========================================================================
   4. CUSTOMIZABLE KEYBINDS DEFINITIONS & PERSISTENCE
   ========================================================================== */
const KEYBIND_ACTIONS = [
  { id: 'tool_pencil', label: 'Tool: Pencil', desc: 'Freehand pixel brush', defaultCombo: 'KeyB' },
  { id: 'tool_line', label: 'Tool: Line', desc: 'Draw straight pixel lines', defaultCombo: 'KeyL' },
  { id: 'tool_rect', label: 'Tool: Rectangle', desc: 'Draw hollow/filled pixel boxes', defaultCombo: 'KeyR' },
  { id: 'tool_fill', label: 'Tool: Flood Fill', desc: 'Contiguous bucket fill', defaultCombo: 'KeyG' },
  { id: 'tool_picker', label: 'Tool: Eyedropper', desc: 'Sample color & shade from canvas', defaultCombo: 'KeyI' },
  { id: 'tool_eraser', label: 'Tool: Eraser', desc: 'Erase pixels back to Air', defaultCombo: 'KeyE' },
  { id: 'undo', label: 'History: Undo', desc: 'Revert last canvas stroke', defaultCombo: 'Ctrl+KeyZ' },
  { id: 'redo', label: 'History: Redo', desc: 'Re-apply undone stroke', defaultCombo: 'Ctrl+KeyY' },
  { id: 'shade_bright', label: 'Shade: Bright (North)', desc: 'Switch active paint shade to Bright (255)', defaultCombo: 'Digit1' },
  { id: 'shade_normal', label: 'Shade: Normal (Flat)', desc: 'Switch active paint shade to Normal (220)', defaultCombo: 'Digit2' },
  { id: 'shade_dark', label: 'Shade: Dark (South)', desc: 'Switch active paint shade to Dark (180)', defaultCombo: 'Digit3' },
  { id: 'brush_inc', label: 'Brush Size +', desc: 'Increase brush thickness by 1px', defaultCombo: 'BracketRight' },
  { id: 'brush_dec', label: 'Brush Size −', desc: 'Decrease brush thickness by 1px', defaultCombo: 'BracketLeft' },
  { id: 'toggle_pixel_grid', label: 'Toggle Pixel Grid', desc: 'Show/hide 1px grid overlay at high zoom', defaultCombo: 'Shift+Digit3' },
  { id: 'toggle_map_grid', label: 'Toggle Map Borders', desc: 'Show/hide 128×128 map tile borders', defaultCombo: 'KeyM' },
  { id: 'zoom_in', label: 'Canvas Zoom In', desc: 'Zoom closer into Painter canvas', defaultCombo: 'Equal' },
  { id: 'zoom_out', label: 'Canvas Zoom Out', desc: 'Zoom out of Painter canvas', defaultCombo: 'Minus' },
  { id: 'reset_view', label: 'Reset Canvas View', desc: 'Center canvas and restore 400% zoom', defaultCombo: 'Digit0' },
  { id: 'open_keybinds', label: 'Open Keybinds Modal', desc: 'Open this shortcut configuration dialog', defaultCombo: 'KeyK' }
];

const STORAGE_KEY_BINDS = 'mapart_helper_painter_keybinds_v1';
const STORAGE_CUSTOM_PRESETS = 'mapart_helper_custom_presets_v1';

function loadSavedKeybinds() {
  const binds = {};
  KEYBIND_ACTIONS.forEach(a => { binds[a.id] = a.defaultCombo; });
  try {
    const raw = localStorage.getItem(STORAGE_KEY_BINDS);
    if (raw) {
      const parsed = JSON.parse(raw);
      for (const id in parsed) {
        if (binds.hasOwnProperty(id) && typeof parsed[id] === 'string') {
          binds[id] = parsed[id];
        }
      }
    }
  } catch (e) { /* ignore */ }
  return binds;
}

function saveKeybinds() {
  try {
    localStorage.setItem(STORAGE_KEY_BINDS, JSON.stringify(state.keybinds));
  } catch (e) { /* ignore */ }
}

function eventToComboString(e) {
  const parts = [];
  if (e.ctrlKey || e.metaKey) parts.push('Ctrl');
  if (e.altKey) parts.push('Alt');
  if (e.shiftKey) parts.push('Shift');

  if (['ControlLeft', 'ControlRight', 'ShiftLeft', 'ShiftRight', 'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight'].includes(e.code)) {
    return null;
  }
  parts.push(e.code);
  return parts.join('+');
}

function formatComboDisplay(combo) {
  if (!combo) return 'Unbound';
  return combo.split('+').map(part => {
    if (part.startsWith('Key')) return part.slice(3);
    if (part.startsWith('Digit')) return part.slice(5);
    const map = {
      BracketLeft: '[',
      BracketRight: ']',
      Equal: '=',
      Minus: '-',
      Space: 'Space',
      Backquote: '`',
      Slash: '/',
      Backslash: '\\',
      Semicolon: ';',
      Quote: "'",
      Comma: ',',
      Period: '.'
    };
    return map[part] || part;
  }).join('+');
}

/* ==========================================================================
   5. GLOBAL APPLICATION STATE
   ========================================================================== */
const state = {
  activeScreen: 'editor',
  mapsW: 1,
  mapsH: 1,
  sourceImage: null,
  showOriginal: false,
  showChunkGrid: true,
  editorZoom: 'fit',
  editorPan: { x: 0, y: 0 },
  highlightedColorId: null,

  paletteConfig: {},
  customPresets: {},
  activePresetKey: 'builtin:everything',
  pixelBuffer: null,
  preprocessedImageData: null,

  // Painter state
  painterTool: 'pencil',
  painterSelectedEntry: { colorId: 8, shade: 1 },
  painterZoom: 4,
  painterPan: { x: 0, y: 0 },
  painterShowPixelGrid: true,
  painterShowMapBorders: true,
  mirrorX: false,
  mirrorY: false,
  spaceDown: false,
  isPanningPainter: false,
  undoStack: [],
  redoStack: [],

  // Keybind state
  keybinds: {},
  listeningActionId: null,

  // Dynamic cursor & placement indicator state
  cursorPos: { x: -120, y: -120 },
  cursorVisible: false,
  cursorPressed: false,
  cursorMode: 'default',
  painterHover: null,
  editorHover: null
};

state.keybinds = loadSavedKeybinds();

MAP_COLORS.forEach(c => {
  const defaultEnabled = c.id !== 3 && c.id !== 12;
  state.paletteConfig[c.id] = {
    enabled: defaultEnabled,
    selectedBlock: c.blocks[0]
  };
});

/* ==========================================================================
   6. COLOR SPACE MATH (CIELAB, REDMEAN, RGB)
   ========================================================================== */
function rgbToLab(r, g, b) {
  let sr = r / 255, sg = g / 255, sb = b / 255;
  sr = sr > 0.04045 ? Math.pow((sr + 0.055) / 1.055, 2.4) : sr / 12.92;
  sg = sg > 0.04045 ? Math.pow((sg + 0.055) / 1.055, 2.4) : sg / 12.92;
  sb = sb > 0.04045 ? Math.pow((sb + 0.055) / 1.055, 2.4) : sb / 12.92;

  let x = (sr * 0.4124564 + sg * 0.3575761 + sb * 0.1804375) / 0.95047;
  let y = (sr * 0.2126729 + sg * 0.7151522 + sb * 0.0721750) / 1.00000;
  let z = (sr * 0.0193339 + sg * 0.1191920 + sb * 0.9503041) / 1.08883;

  x = x > 0.008856 ? Math.cbrt(x) : (7.787 * x) + 16 / 116;
  y = y > 0.008856 ? Math.cbrt(y) : (7.787 * y) + 16 / 116;
  z = z > 0.008856 ? Math.cbrt(z) : (7.787 * z) + 16 / 116;

  return [(116 * y) - 16, 500 * (x - y), 200 * (y - z)];
}

function rgbToOklab(r, g, b) {
  let lr = r / 255, lg = g / 255, lb = b / 255;
  lr = lr > 0.04045 ? Math.pow((lr + 0.055) / 1.055, 2.4) : lr / 12.92;
  lg = lg > 0.04045 ? Math.pow((lg + 0.055) / 1.055, 2.4) : lg / 12.92;
  lb = lb > 0.04045 ? Math.pow((lb + 0.055) / 1.055, 2.4) : lb / 12.92;

  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);

  return [
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
  ];
}

// Squared CIEDE2000 distance (kL = kC = kH = 1) for accurate perceptual nearest-color lookup
function ciede2000DistSq(L1, a1, b1, L2, a2, b2) {
  const rad2deg = 180 / Math.PI;
  const deg2rad = Math.PI / 180;

  const C1 = Math.hypot(a1, b1);
  const C2 = Math.hypot(a2, b2);
  const Cbar = 0.5 * (C1 + C2);
  const Cbar7 = Math.pow(Cbar, 7);
  const G = 0.5 * (1 - Math.sqrt(Cbar7 / (Cbar7 + 6103515625))); // 25^7 = 6103515625

  const a1p = (1 + G) * a1;
  const a2p = (1 + G) * a2;
  const C1p = Math.hypot(a1p, b1);
  const C2p = Math.hypot(a2p, b2);

  let h1p = (b1 === 0 && a1p === 0) ? 0 : Math.atan2(b1, a1p) * rad2deg;
  if (h1p < 0) h1p += 360;
  let h2p = (b2 === 0 && a2p === 0) ? 0 : Math.atan2(b2, a2p) * rad2deg;
  if (h2p < 0) h2p += 360;

  const dLp = L2 - L1;
  const dCp = C2p - C1p;

  let dhp = 0;
  if (C1p * C2p !== 0) {
    const diff = h2p - h1p;
    if (Math.abs(diff) <= 180) dhp = diff;
    else if (diff > 180) dhp = diff - 360;
    else dhp = diff + 360;
  }
  const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin(0.5 * dhp * deg2rad);

  const Lbarp = 0.5 * (L1 + L2);
  const Cbarp = 0.5 * (C1p + C2p);

  let hbarp = 0.5 * (h1p + h2p);
  if (C1p * C2p !== 0) {
    if (Math.abs(h1p - h2p) <= 180) hbarp = 0.5 * (h1p + h2p);
    else if (h1p + h2p < 360) hbarp = 0.5 * (h1p + h2p + 360);
    else hbarp = 0.5 * (h1p + h2p - 360);
  }

  const T =
    1 -
    0.17 * Math.cos((hbarp - 30) * deg2rad) +
    0.24 * Math.cos((2 * hbarp) * deg2rad) +
    0.32 * Math.cos((3 * hbarp + 6) * deg2rad) -
    0.20 * Math.cos((4 * hbarp - 63) * deg2rad);

  const dTheta = 30 * Math.exp(-Math.pow((hbarp - 275) / 25, 2));
  const Cbarp7 = Math.pow(Cbarp, 7);
  const RC = 2 * Math.sqrt(Cbarp7 / (Cbarp7 + 6103515625));
  const Lbarp50Sq = Math.pow(Lbarp - 50, 2);
  const SL = 1 + (0.015 * Lbarp50Sq) / Math.sqrt(20 + Lbarp50Sq);
  const SC = 1 + 0.045 * Cbarp;
  const SH = 1 + 0.015 * Cbarp * T;
  const RT = -Math.sin(2 * dTheta * deg2rad) * RC;

  const tL = dLp / SL;
  const tC = dCp / SC;
  const tH = dHp / SH;

  return tL * tL + tC * tC + tH * tH + RT * tC * tH;
}

function getShadedRGB(baseRgb, shadeIdx) {
  const m = SHADE_MULTIPLIERS[shadeIdx];
  return [
    Math.round(baseRgb[0] * m),
    Math.round(baseRgb[1] * m),
    Math.round(baseRgb[2] * m)
  ];
}

function formatBlockName(id) {
  return id.replace('minecraft:', '').split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

/* ==========================================================================
   7. BUILT-IN SAMPLE ARTWORK GENERATOR
   ========================================================================== */
function loadSampleArtwork() {
  const off = document.createElement('canvas');
  off.width = 512;
  off.height = 512;
  const ctx = off.getContext('2d');

  const sky = ctx.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, '#18224a');
  sky.addColorStop(0.45, '#643a9c');
  sky.addColorStop(0.75, '#e86f52');
  sky.addColorStop(1, '#fbd36b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  const sunGrad = ctx.createRadialGradient(256, 245, 14, 256, 245, 125);
  sunGrad.addColorStop(0, '#ffffff');
  sunGrad.addColorStop(0.45, '#fff3a1');
  sunGrad.addColorStop(1, 'rgba(255, 200, 90, 0)');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(256, 245, 125, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#2e2447';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.lineTo(95, 215);
  ctx.lineTo(190, 305);
  ctx.lineTo(310, 190);
  ctx.lineTo(425, 290);
  ctx.lineTo(512, 235);
  ctx.lineTo(512, 360);
  ctx.lineTo(0, 360);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#2a693b';
  ctx.beginPath();
  ctx.moveTo(0, 345);
  ctx.quadraticCurveTo(160, 290, 320, 355);
  ctx.quadraticCurveTo(430, 390, 512, 330);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  const lake = ctx.createLinearGradient(0, 375, 0, 512);
  lake.addColorStop(0, '#3a6ea5');
  lake.addColorStop(1, '#193257');
  ctx.fillStyle = lake;
  ctx.fillRect(0, 385, 512, 127);

  ctx.fillStyle = 'rgba(255, 240, 165, 0.72)';
  for (let i = 0; i < 11; i++) {
    const w = 95 - i * 6;
    ctx.fillRect(256 - w / 2 + Math.sin(i) * 8, 392 + i * 10, w, 4);
  }

  const img = new Image();
  img.onload = () => {
    state.sourceImage = img;
    recomputeMapart();
  };
  img.src = off.toDataURL();
}

/* ==========================================================================
   8. IMAGE PREPROCESSING & QUANTIZATION / DITHERING ENGINE
   ========================================================================== */
let recomputeTimer = null;
function scheduleRecompute() {
  clearTimeout(recomputeTimer);
  recomputeTimer = setTimeout(recomputeMapart, 75);
}

function toggleCustomAlphaPicker() {
  const mode = document.getElementById('alphaMode').value;
  document.getElementById('alphaColorPicker').disabled = (mode !== 'custom');
}

function handleGridResize() {
  const w = Math.max(1, Math.min(8, parseInt(document.getElementById('mapsWidth').value) || 1));
  const h = Math.max(1, Math.min(8, parseInt(document.getElementById('mapsHeight').value) || 1));
  document.getElementById('mapsWidth').value = w;
  document.getElementById('mapsHeight').value = h;
  state.mapsW = w;
  state.mapsH = h;
  document.getElementById('pixelDimsLabel').textContent = `${w * 128} × ${h * 128} px`;
  state.undoStack = [];
  state.redoStack = [];
  updateUndoRedoButtons();
  recomputeMapart();
}

function resetAdjustments() {
  setSliderValue('adjBrightness', 0, false);
  setSliderValue('adjContrast', 0, false);
  setSliderValue('adjSaturation', 0, false);
  setSliderValue('imgScale', 100, false);
  setSliderValue('imgPanX', 0, false);
  setSliderValue('imgPanY', 0, false);
  scheduleRecompute();
}

function buildActivePaletteEntries() {
  const mode = document.getElementById('shadingMode').value;
  const uses3DShades = mode === '3d' || mode === 'valley';
  const shadesToUse = uses3DShades ? [0, 1, 2] : [1];
  const entries = [];

  for (let idx = 0; idx < MAP_COLORS.length; idx++) {
    const mc = MAP_COLORS[idx];
    const cfg = state.paletteConfig[mc.id];
    if (!cfg || !cfg.enabled) continue;
    const shadeList = PRECOMPUTED_SHADES[idx];

    for (const s of shadesToUse) {
      const pre = shadeList[s];
      entries.push({
        colorId: mc.id,
        shade: s,
        encoded: mc.id * 4 + s,
        r: pre.rgb[0],
        g: pre.rgb[1],
        b: pre.rgb[2],
        L: pre.L,
        a: pre.a,
        B: pre.B,
        oL: pre.oL,
        oa: pre.oa,
        ob: pre.ob,
        block: cfg.selectedBlock
      });
    }
  }
  return entries;
}

function findClosestEntry(r, g, b, entries, metric) {
  if (entries.length === 0) return null;
  let best = entries[0];
  let bestDist = Infinity;

  let targetLab = null;
  let targetOklab = null;
  if (metric === 'lab' || metric === 'ciede2000') {
    targetLab = rgbToLab(r, g, b);
  } else if (metric === 'oklab') {
    targetOklab = rgbToOklab(r, g, b);
  }

  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    let dist;
    if (metric === 'ciede2000') {
      dist = ciede2000DistSq(targetLab[0], targetLab[1], targetLab[2], e.L, e.a, e.B);
    } else if (metric === 'oklab') {
      const dL = targetOklab[0] - e.oL;
      const da = targetOklab[1] - e.oa;
      const db = targetOklab[2] - e.ob;
      dist = dL * dL + da * da + db * db;
    } else if (metric === 'lab') {
      const dL = targetLab[0] - e.L;
      const da = targetLab[1] - e.a;
      const db = targetLab[2] - e.B;
      dist = dL * dL + da * da + db * db;
    } else if (metric === 'redmean') {
      const rmean = (r + e.r) * 0.5;
      const dr = r - e.r;
      const dg = g - e.g;
      const db = b - e.b;
      dist = (((512 + rmean) * dr * dr) >> 8) + 4 * dg * dg + (((767 - rmean) * db * db) >> 8);
    } else {
      const dr = r - e.r;
      const dg = g - e.g;
      const db = b - e.b;
      dist = dr * dr + dg * dg + db * db;
    }

    if (dist < bestDist) {
      bestDist = dist;
      best = e;
    }
  }
  return best;
}

function recomputeMapart() {
  const badge = document.getElementById('processingBadge');
  if (badge) badge.classList.add('visible');

  const jobId = ++quantizeJobCounter;
  const width = state.mapsW * 128;
  const height = state.mapsH * 128;

  if (!preprocessCanvas) {
    preprocessCanvas = document.createElement('canvas');
  }
  if (preprocessCanvas.width !== width) preprocessCanvas.width = width;
  if (preprocessCanvas.height !== height) preprocessCanvas.height = height;

  const ctx = preprocessCanvas.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, width, height);

  const alphaMode = document.getElementById('alphaMode').value;
  if (alphaMode === 'custom') {
    ctx.fillStyle = document.getElementById('alphaColorPicker').value;
    ctx.fillRect(0, 0, width, height);
  }

  if (state.sourceImage) {
    const img = state.sourceImage;
    const fit = document.getElementById('fitMode').value;
    const userScale = (parseFloat(document.getElementById('imgScale').value) || 100) / 100;
    const panX = (parseFloat(document.getElementById('imgPanX').value) || 0) / 100;
    const panY = (parseFloat(document.getElementById('imgPanY').value) || 0) / 100;

    let drawW = width, drawH = height;
    if (fit === 'cover') {
      const scale = Math.max(width / img.width, height / img.height);
      drawW = img.width * scale;
      drawH = img.height * scale;
    } else if (fit === 'contain') {
      const scale = Math.min(width / img.width, height / img.height);
      drawW = img.width * scale;
      drawH = img.height * scale;
    }

    drawW *= userScale;
    drawH *= userScale;
    const dx = (width - drawW) / 2 + panX * width * 0.5;
    const dy = (height - drawH) / 2 + panY * height * 0.5;

    const bright = 100 + (parseInt(document.getElementById('adjBrightness').value) || 0);
    const cont = 100 + (parseInt(document.getElementById('adjContrast').value) || 0);
    const sat = 100 + (parseInt(document.getElementById('adjSaturation').value) || 0);
    ctx.filter = `brightness(${bright}%) contrast(${cont}%) saturate(${sat}%)`;
    ctx.drawImage(img, dx, dy, drawW, drawH);
    ctx.filter = 'none';
  }

  const imgData = ctx.getImageData(0, 0, width, height);
  state.preprocessedImageData = imgData;

  const activeEntries = buildActivePaletteEntries();
  const metric = document.getElementById('colorMetric').value;
  const dither = document.getElementById('ditherAlgo').value;
  const strength = (parseInt(document.getElementById('ditherStrength').value) || 0) / 100;

  const worker = getQuantizeWorker();
  worker.onmessage = function(ev) {
    if (ev.data.jobId !== quantizeJobCounter) return;
    if (state.mapsW * 128 !== width || state.mapsH * 128 !== height) return;

    state.pixelBuffer = ev.data.buffer;
    renderEditorCanvas();
    rebuildMaterialList();
    if (state.activeScreen === 'export') {
      updateExportScreenStats();
    }
    if (jobId === quantizeJobCounter && badge) {
      badge.classList.remove('visible');
    }
  };

  const rgbaCopy = new Uint8ClampedArray(imgData.data);
  worker.postMessage(
    { jobId, width, height, rgba: rgbaCopy, entries: activeEntries, metric, dither, strength },
    [rgbaCopy.buffer]
  );
}

/* ==========================================================================
   9. EDITOR CANVAS RENDERING & VIEWPORT INTERACTION
   ========================================================================== */
function renderEditorCanvas() {
  const canvas = document.getElementById('editorCanvas');
  const width = state.mapsW * 128;
  const height = state.mapsH * 128;
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (state.showOriginal && state.preprocessedImageData) {
    ctx.putImageData(state.preprocessedImageData, 0, 0);
  } else if (state.pixelBuffer) {
    const out = ctx.createImageData(width, height);
    const data = out.data;
    const buf = state.pixelBuffer;
    const hlColor = state.highlightedColorId;

    for (let i = 0; i < buf.length; i++) {
      const val = buf[i];
      const p = i * 4;
      if (val < 0) {
        data[p + 3] = 0;
        continue;
      }
      const colorId = val >> 2;
      const shade = val & 3;
      const mc = MAP_COLORS[colorId - 1];
      const rgb = getShadedRGB(mc.rgb, shade);

      if (hlColor !== null && colorId !== hlColor) {
        data[p] = Math.round(rgb[0] * 0.22);
        data[p + 1] = Math.round(rgb[1] * 0.22);
        data[p + 2] = Math.round(rgb[2] * 0.22);
        data[p + 3] = 255;
      } else {
        data[p] = rgb[0];
        data[p + 1] = rgb[1];
        data[p + 2] = rgb[2];
        data[p + 3] = 255;
      }
    }
    ctx.putImageData(out, 0, 0);
  }

  if (state.showChunkGrid && (state.mapsW > 1 || state.mapsH > 1)) {
    ctx.strokeStyle = 'rgba(91, 138, 245, 0.8)';
    ctx.lineWidth = 1;
    for (let mx = 1; mx < state.mapsW; mx++) {
      ctx.beginPath();
      ctx.moveTo(mx * 128 + 0.5, 0);
      ctx.lineTo(mx * 128 + 0.5, height);
      ctx.stroke();
    }
    for (let my = 1; my < state.mapsH; my++) {
      ctx.beginPath();
      ctx.moveTo(0, my * 128 + 0.5);
      ctx.lineTo(width, my * 128 + 0.5);
      ctx.stroke();
    }
  }

  if (state.editorHover && !state.showOriginal) {
    const { x: hx, z: hz } = state.editorHover;
    if (hx >= 0 && hx < width && hz >= 0 && hz < height) {
      const tileX = Math.floor(hx / 128);
      const tileZ = Math.floor(hz / 128);

      ctx.strokeStyle = 'rgba(147, 197, 253, 0.45)';
      ctx.lineWidth = 1;
      ctx.strokeRect(tileX * 128 + 0.5, tileZ * 128 + 0.5, 127, 127);

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.strokeRect(hx + 0.5, hz + 0.5, 1, 1);
      ctx.strokeStyle = 'rgba(79, 128, 247, 0.95)';
      ctx.strokeRect(hx - 0.5, hz - 0.5, 3, 3);
    }
  }

  applyEditorTransform();
}

function getEditorNumericScale() {
  const stage = document.getElementById('editorStage');
  const width = state.mapsW * 128;
  const height = state.mapsH * 128;
  if (state.editorZoom === 'fit') {
    const pad = 48;
    const maxW = Math.max(128, stage.clientWidth - pad);
    const maxH = Math.max(128, stage.clientHeight - pad);
    return Math.max(0.25, Math.min(8, Math.min(maxW / width, maxH / height)));
  }
  return Math.max(0.25, Math.min(10, Number(state.editorZoom) || 1));
}

function zoomEditorAtPoint(targetZoom, clientX = null, clientY = null) {
  const stage = document.getElementById('editorStage');
  const prevScale = getEditorNumericScale();

  if (targetZoom === 'fit') {
    state.editorZoom = 'fit';
    state.editorPan = { x: 0, y: 0 };
    applyEditorTransform();
    return;
  }

  const nextScale = Math.max(0.25, Math.min(10, Number(targetZoom) || 1));
  const rect = stage.getBoundingClientRect();
  const cx = (clientX !== null ? clientX : rect.left + rect.width / 2) - (rect.left + rect.width / 2);
  const cy = (clientY !== null ? clientY : rect.top + rect.height / 2) - (rect.top + rect.height / 2);

  const ratio = nextScale / prevScale;
  state.editorPan = {
    x: cx - (cx - state.editorPan.x) * ratio,
    y: cy - (cy - state.editorPan.y) * ratio
  };
  state.editorZoom = nextScale;
  applyEditorTransform();
}

function setEditorZoom(z) {
  zoomEditorAtPoint(z);
}

function applyEditorTransform() {
  const canvas = document.getElementById('editorCanvas');
  const width = state.mapsW * 128;
  const height = state.mapsH * 128;
  const scale = getEditorNumericScale();

  document.getElementById('editorZoomLabel').textContent =
    state.editorZoom === 'fit'
      ? `Zoom: Fit (${Math.round(scale * 100)}%)`
      : `Zoom: ${Math.round(scale * 100)}%`;

  canvas.style.width = `${width * scale}px`;
  canvas.style.height = `${height * scale}px`;
  canvas.style.transform = `translate(${state.editorPan.x}px, ${state.editorPan.y}px)`;
}

function setShowOriginal(flag) {
  state.showOriginal = flag;
  document.getElementById('btnCompareOriginal').classList.toggle('active', flag);
  renderEditorCanvas();
}

function toggleChunkGrid() {
  state.showChunkGrid = !state.showChunkGrid;
  document.getElementById('btnToggleGrid').classList.toggle('active', state.showChunkGrid);
  renderEditorCanvas();
}

/* ==========================================================================
   10. INTERACTIVE MATERIAL LIST WITH BLOCK TEXTURE ICONS
   ========================================================================== */
let currentMaterials = [];

function formatStacksAndShulkers(count) {
  const shulkers = Math.floor(count / 1728);
  const remAfterSB = count % 1728;
  const stacks = Math.floor(remAfterSB / 64);
  const items = remAfterSB % 64;

  const parts = [];
  if (shulkers > 0) parts.push(`${shulkers} SB`);
  if (stacks > 0) parts.push(`${stacks} st`);
  if (items > 0 || parts.length === 0) parts.push(`${items}`);
  return parts.join(' + ');
}

function rebuildMaterialList() {
  const counts = new Map();
  let totalBlocks = 0;

  if (state.pixelBuffer) {
    for (let i = 0; i < state.pixelBuffer.length; i++) {
      const val = state.pixelBuffer[i];
      if (val < 0) continue;
      const colorId = val >> 2;
      counts.set(colorId, (counts.get(colorId) || 0) + 1);
      totalBlocks++;
    }
  }

  const items = [];
  counts.forEach((count, colorId) => {
    const mc = MAP_COLORS[colorId - 1];
    const cfg = state.paletteConfig[colorId];
    items.push({
      colorId,
      colorName: mc.name,
      rgb: mc.rgb,
      blockId: cfg.selectedBlock,
      blockName: formatBlockName(cfg.selectedBlock),
      count,
      pct: totalBlocks > 0 ? ((count / totalBlocks) * 100).toFixed(1) : '0.0'
    });
  });

  items.sort((a, b) => b.count - a.count);
  currentMaterials = items;

  document.getElementById('materialTotalSummary').textContent =
    `Total: ${totalBlocks.toLocaleString()} blocks • ${items.length} unique materials`;

  renderFilteredMaterialRows();
}

function renderFilteredMaterialRows() {
  const container = document.getElementById('materialListContainer');
  const query = (document.getElementById('materialFilterInput')?.value || '').toLowerCase().trim();

  const visibleItems = query
    ? currentMaterials.filter(m =>
        m.blockName.toLowerCase().includes(query) ||
        m.blockId.toLowerCase().includes(query) ||
        m.colorName.toLowerCase().includes(query) ||
        String(m.colorId) === query
      )
    : currentMaterials;

  if (visibleItems.length === 0) {
    container.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-muted);font-size:12px;">No matching blocks found.</div>`;
    return;
  }

  container.innerHTML = visibleItems.map(item => `
    <div class="mat-row"
         title="${item.blockId} — #${item.colorId} ${item.colorName}"
         onmouseenter="highlightMaterial(${item.colorId})"
         onmouseleave="highlightMaterial(null)">
      <img class="mat-block-icon mc-pixel-art" data-block-id="${item.blockId}" src="${getBlockTextureURL(item.blockId)}" alt="${item.blockName}" />
      <div class="mat-info">
        <div class="mat-name">${item.blockName}</div>
        <div class="mat-sub">
          <span class="mat-color-dot" style="background:rgb(${item.rgb[0]},${item.rgb[1]},${item.rgb[2]});"></span>
          <span>#${item.colorId} ${item.colorName} • ${item.pct}%</span>
        </div>
      </div>
      <div class="mat-count-box">
        <div class="mat-total">${item.count.toLocaleString()}</div>
        <div class="mat-stacks">${formatStacksAndShulkers(item.count)}</div>
      </div>
      <button class="mat-remove-btn" title="Exclude ${item.blockName} and recalculate" onclick="excludeMaterialColor(event, ${item.colorId})">×</button>
    </div>
  `).join('');
}

function highlightMaterial(colorId) {
  if (state.highlightedColorId === colorId) return;
  state.highlightedColorId = colorId;
  renderEditorCanvas();
}

function excludeMaterialColor(event, colorId) {
  event.stopPropagation();
  state.highlightedColorId = null;
  state.paletteConfig[colorId].enabled = false;
  updateActivePaletteCount();
  renderPaletteManager();
  recomputeMapart();
  showToast(`Excluded ${MAP_COLORS[colorId - 1].name} and recalculated mapart`);
}

/* ==========================================================================
   11. MAPART PAINTER (WITH BLOCK TEXTURES & SHADE BARS)
   ========================================================================== */
function selectPainterTool(tool) {
  state.painterTool = tool;
  document.querySelectorAll('[id^="tool-"]').forEach(b => b.classList.remove('active'));
  const activeBtn = document.getElementById(`tool-${tool}`);
  if (activeBtn) activeBtn.classList.add('active');
}

function ensureValidPainterSelection() {
  const shadingMode = document.getElementById('shadingMode')?.value || 'valley';
  const uses3DShades = shadingMode === '3d' || shadingMode === 'valley';
  if (!uses3DShades && state.painterSelectedEntry.shade !== 1) {
    state.painterSelectedEntry.shade = 1;
  }

  [0, 1, 2].forEach(s => {
    const btn = document.getElementById(`shadeBtn-${s}`);
    if (!btn) return;
    const allowed = uses3DShades || s === 1;
    btn.disabled = !allowed;
    btn.classList.toggle('active', allowed && state.painterSelectedEntry.shade === s);
  });

  const curCfg = state.paletteConfig[state.painterSelectedEntry.colorId];
  if (!curCfg || !curCfg.enabled) {
    const firstEnabled = MAP_COLORS.find(mc => state.paletteConfig[mc.id]?.enabled);
    if (firstEnabled) {
      state.painterSelectedEntry.colorId = firstEnabled.id;
    }
  }
}

function setPainterShade(shade) {
  const shadingMode = document.getElementById('shadingMode')?.value || 'valley';
  const uses3DShades = shadingMode === '3d' || shadingMode === 'valley';
  state.painterSelectedEntry.shade = uses3DShades ? shade : 1;
  ensureValidPainterSelection();
  renderPainterPalette();
}

function changeBrushSizeBy(delta) {
  const el = document.getElementById('brushSize');
  const next = Math.max(1, Math.min(20, (parseInt(el.value, 10) || 1) + delta));
  setSliderValue('brushSize', next, false);
  showToast(`Brush size: ${next}×${next}px`);
}

function toggleMirror(axis) {
  if (axis === 'x') {
    state.mirrorX = !state.mirrorX;
    document.getElementById('btnMirrorX').classList.toggle('active', state.mirrorX);
  } else {
    state.mirrorY = !state.mirrorY;
    document.getElementById('btnMirrorY').classList.toggle('active', state.mirrorY);
  }
}

function pushUndoSnapshot() {
  if (!state.pixelBuffer) return;
  state.undoStack.push(new Int16Array(state.pixelBuffer));
  if (state.undoStack.length > 40) state.undoStack.shift();
  state.redoStack = [];
  updateUndoRedoButtons();
}

function painterUndo() {
  if (!state.undoStack.length) return;
  state.redoStack.push(new Int16Array(state.pixelBuffer));
  state.pixelBuffer = state.undoStack.pop();
  updateUndoRedoButtons();
  renderPainterCanvas();
  renderUsedSwatchesBar();
}

function painterRedo() {
  if (!state.redoStack.length) return;
  state.undoStack.push(new Int16Array(state.pixelBuffer));
  state.pixelBuffer = state.redoStack.pop();
  updateUndoRedoButtons();
  renderPainterCanvas();
  renderUsedSwatchesBar();
}

function updateUndoRedoButtons() {
  document.getElementById('btnUndo').disabled = state.undoStack.length === 0;
  document.getElementById('btnRedo').disabled = state.redoStack.length === 0;
}

function clearPainterCanvas() {
  pushUndoSnapshot();
  state.pixelBuffer.fill(-1);
  renderPainterCanvas();
  renderUsedSwatchesBar();
  showToast('Cleared mapart canvas to air');
}

function applyPainterToEditor() {
  renderEditorCanvas();
  rebuildMaterialList();
  switchScreen('editor');
  showToast('Synced painted pixels to Editor & Material List');
}

function renderUsedSwatchesBar() {
  const container = document.getElementById('painterUsedSwatches');
  if (!container) return;
  if (!state.pixelBuffer) {
    container.innerHTML = '<span style="font-size:11px;color:var(--text-muted);">None yet</span>';
    return;
  }

  const seen = new Set();
  for (let i = 0; i < state.pixelBuffer.length; i++) {
    const val = state.pixelBuffer[i];
    if (val >= 0) seen.add(val);
    if (seen.size >= 24) break;
  }

  let html = '';
  seen.forEach(encoded => {
    const colorId = encoded >> 2;
    const shade = encoded & 3;
    const mc = MAP_COLORS[colorId - 1];
    const cfg = state.paletteConfig[colorId];
    if (!mc || !cfg) return;
    const rgb = getShadedRGB(mc.rgb, shade);
    const blockName = formatBlockName(cfg.selectedBlock);
    html += `<button type="button"
                    class="paint-swatch"
                    style="width:22px;height:22px;background:rgb(${rgb[0]},${rgb[1]},${rgb[2]});"
                    title="${blockName} (${cfg.selectedBlock}) — #${mc.id} ${mc.name} • ${SHADE_NAMES[shade]}"
                    onclick="selectPaintColor(${colorId}, ${shade})"></button>`;
  });
  container.innerHTML = html || '<span style="font-size:11px;color:var(--text-muted);">None yet</span>';
}
function renderPainterPalette() {
  ensureValidPainterSelection();
  const grid = document.getElementById('painterPaletteGrid');
  const countEl = document.getElementById('painterPaletteCount');
  const query = (document.getElementById('painterPaletteSearch').value || '').toLowerCase().trim();
  const shade = state.painterSelectedEntry.shade;

  const activeColors = MAP_COLORS.filter(mc => state.paletteConfig[mc.id]?.enabled);
  if (countEl) {
    countEl.textContent = `${activeColors.length} active`;
  }

  const filtered = activeColors.filter(mc => {
    if (!query) return true;
    const cfg = state.paletteConfig[mc.id];
    return mc.name.toLowerCase().includes(query) ||
           String(mc.id) === query ||
           cfg.selectedBlock.toLowerCase().includes(query) ||
           formatBlockName(cfg.selectedBlock).toLowerCase().includes(query);
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;padding:12px;text-align:center;color:var(--text-muted);font-size:11px;">No active palette colors match.</div>`;
    updateSelectedPaintPreview();
    return;
  }

  grid.innerHTML = filtered.map(mc => {
    const cfg = state.paletteConfig[mc.id];
    const rgb = getShadedRGB(mc.rgb, shade);
    const isSel = state.painterSelectedEntry.colorId === mc.id;
    const blockName = formatBlockName(cfg.selectedBlock);
    return `<button type="button"
                    class="paint-swatch ${isSel ? 'selected' : ''}"
                    style="background:rgb(${rgb[0]},${rgb[1]},${rgb[2]});"
                    title="${blockName} (${cfg.selectedBlock}) — #${mc.id} ${mc.name} • ${SHADE_NAMES[shade]}"
                    onclick="selectPaintColor(${mc.id}, ${shade})"></button>`;
  }).join('');

  updateSelectedPaintPreview();
}

function selectPaintColor(colorId, shade) {
  const cfg = state.paletteConfig[colorId];
  if (!cfg || !cfg.enabled) return;
  const shadingMode = document.getElementById('shadingMode')?.value || 'valley';
  const uses3DShades = shadingMode === '3d' || shadingMode === 'valley';
  const nextShade = uses3DShades ? shade : 1;

  state.painterSelectedEntry = { colorId, shade: nextShade };
  if (state.painterTool === 'eraser' || state.painterTool === 'picker') {
    selectPainterTool('pencil');
  }
  renderPainterPalette();
}

function updateSelectedPaintPreview() {
  ensureValidPainterSelection();
  const { colorId, shade } = state.painterSelectedEntry;
  const mc = MAP_COLORS[colorId - 1] || MAP_COLORS[7];
  const cfg = state.paletteConfig[colorId] || { selectedBlock: mc.blocks[0], enabled: true };
  const rgb = getShadedRGB(mc.rgb, shade);
  const blockName = formatBlockName(cfg.selectedBlock);

  const swatchEl = document.getElementById('selectedPaintColorSwatch');
  if (swatchEl) {
    swatchEl.style.background = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
    swatchEl.title = `${blockName} (${cfg.selectedBlock})`;
  }
  const nameEl = document.getElementById('selectedPaintName');
  if (nameEl) {
    nameEl.textContent = `${mc.name} (#${mc.id})`;
  }
  const metaEl = document.getElementById('selectedPaintMeta');
  if (metaEl) {
    metaEl.textContent = `${blockName} • ${SHADE_NAMES[shade]}`;
  }
}

function renderPainterCanvas(shapePreview = null) {
  const canvas = document.getElementById('painterCanvas');
  const width = state.mapsW * 128;
  const height = state.mapsH * 128;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const out = ctx.createImageData(width, height);
  const data = out.data;
  const buf = state.pixelBuffer;

  if (buf) {
    for (let i = 0; i < buf.length; i++) {
      const val = buf[i];
      const p = i * 4;
      if (val < 0) {
        data[p + 3] = 0;
        continue;
      }
      const mc = MAP_COLORS[(val >> 2) - 1];
      const rgb = getShadedRGB(mc.rgb, val & 3);
      data[p] = rgb[0];
      data[p + 1] = rgb[1];
      data[p + 2] = rgb[2];
      data[p + 3] = 255;
    }
  }
  ctx.putImageData(out, 0, 0);

  if (shapePreview) {
    const { type, x0, y0, x1, y1 } = shapePreview;
    const { colorId, shade } = state.painterSelectedEntry;
    const rgb = getShadedRGB(MAP_COLORS[colorId - 1].rgb, shade);
    ctx.fillStyle = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;

    if (type === 'line') {
      plotBresenham(x0, y0, x1, y1, (px, py) => {
        if (px >= 0 && px < width && py >= 0 && py < height) ctx.fillRect(px, py, 1, 1);
      });
    } else if (type === 'rect') {
      const minX = Math.max(0, Math.min(x0, x1));
      const maxX = Math.min(width - 1, Math.max(x0, x1));
      const minY = Math.max(0, Math.min(y0, y1));
      const maxY = Math.min(height - 1, Math.max(y0, y1));
      for (let x = minX; x <= maxX; x++) {
        ctx.fillRect(x, minY, 1, 1);
        ctx.fillRect(x, maxY, 1, 1);
      }
      for (let y = minY; y <= maxY; y++) {
        ctx.fillRect(minX, y, 1, 1);
        ctx.fillRect(maxX, y, 1, 1);
      }
    }
  }

  if (state.painterHover && !state.isPanningPainter && !state.spaceDown) {
    const { x: hx, y: hy } = state.painterHover;
    if (hx >= 0 && hx < width && hy >= 0 && hy < height) {
      const brushSize = parseInt(document.getElementById('brushSize').value, 10) || 1;
      const half = Math.floor(brushSize / 2);
      const { colorId, shade } = state.painterSelectedEntry;
      const mc = MAP_COLORS[colorId - 1] || MAP_COLORS[7];
      const rgb = getShadedRGB(mc.rgb, shade);

      const getMirroredCoords = (bx, by) => {
        const pts = [[bx, by]];
        if (state.mirrorX) pts.push([width - brushSize - bx, by]);
        if (state.mirrorY) pts.push([bx, height - brushSize - by]);
        if (state.mirrorX && state.mirrorY) pts.push([width - brushSize - bx, height - brushSize - by]);
        return pts;
      };

      const startX = hx - half;
      const startY = hy - half;
      const footprints = getMirroredCoords(startX, startY);

      footprints.forEach(([fx, fy], idx) => {
        const isPrimary = idx === 0;
        if (state.painterTool === 'pencil' || state.painterTool === 'line' || state.painterTool === 'rect') {
          ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${isPrimary ? 0.55 : 0.32})`;
          ctx.fillRect(fx, fy, brushSize, brushSize);
          ctx.strokeStyle = isPrimary ? '#4ade80' : 'rgba(74, 222, 128, 0.75)';
          ctx.lineWidth = 1;
          ctx.strokeRect(fx + 0.25, fy + 0.25, Math.max(0.5, brushSize - 0.5), Math.max(0.5, brushSize - 0.5));
        } else if (state.painterTool === 'eraser') {
          ctx.fillStyle = `rgba(248, 113, 113, ${isPrimary ? 0.35 : 0.2})`;
          ctx.fillRect(fx, fy, brushSize, brushSize);
          ctx.strokeStyle = isPrimary ? '#f87171' : 'rgba(248, 113, 113, 0.7)';
          ctx.lineWidth = 1;
          ctx.strokeRect(fx + 0.25, fy + 0.25, Math.max(0.5, brushSize - 0.5), Math.max(0.5, brushSize - 0.5));
        } else if (state.painterTool === 'fill') {
          ctx.strokeStyle = '#60a5fa';
          ctx.lineWidth = 1;
          ctx.strokeRect(hx + 0.25, hy + 0.25, 0.5, 0.5);
        } else if (state.painterTool === 'picker') {
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 1;
          ctx.strokeRect(hx - 1 + 0.5, hy - 1 + 0.5, 2, 2);
        }
      });

      if (state.mirrorX) {
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(width / 2, 0);
        ctx.lineTo(width / 2, height);
        ctx.stroke();
        ctx.restore();
      }
      if (state.mirrorY) {
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        ctx.lineTo(width, height / 2);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  if (state.painterShowMapBorders && (state.mapsW > 1 || state.mapsH > 1)) {
    ctx.strokeStyle = 'rgba(91, 138, 245, 0.75)';
    ctx.lineWidth = 1;
    for (let mx = 1; mx < state.mapsW; mx++) {
      ctx.beginPath();
      ctx.moveTo(mx * 128 + 0.5, 0);
      ctx.lineTo(mx * 128 + 0.5, height);
      ctx.stroke();
    }
    for (let my = 1; my < state.mapsH; my++) {
      ctx.beginPath();
      ctx.moveTo(0, my * 128 + 0.5);
      ctx.lineTo(width, my * 128 + 0.5);
      ctx.stroke();
    }
  }

  const z = state.painterZoom;
  canvas.style.width = `${width * z}px`;
  canvas.style.height = `${height * z}px`;
  canvas.style.transform = `translate(${state.painterPan.x}px, ${state.painterPan.y}px)`;

  if (state.painterShowPixelGrid && z >= 6) {
    canvas.style.backgroundImage = `
      linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)
    `;
    canvas.style.backgroundSize = `${z}px ${z}px`;
  } else {
    canvas.style.backgroundImage = 'none';
  }

  document.getElementById('painterZoomLabel').textContent = `Zoom: ${z * 100}%`;
}

function adjustPainterZoom(dir, clientX = null, clientY = null) {
  const steps = [1, 2, 3, 4, 6, 8, 12, 16];
  let idx = steps.indexOf(state.painterZoom);
  if (idx === -1) idx = 3;
  const nextIdx = Math.max(0, Math.min(steps.length - 1, idx + dir));
  const nextZoom = steps[nextIdx];
  if (nextZoom === state.painterZoom) return;

  const stage = document.getElementById('painterStage');
  const rect = stage.getBoundingClientRect();
  const cx = (clientX !== null ? clientX : rect.left + rect.width / 2) - (rect.left + rect.width / 2);
  const cy = (clientY !== null ? clientY : rect.top + rect.height / 2) - (rect.top + rect.height / 2);

  const ratio = nextZoom / state.painterZoom;
  state.painterPan = {
    x: cx - (cx - state.painterPan.x) * ratio,
    y: cy - (cy - state.painterPan.y) * ratio
  };
  state.painterZoom = nextZoom;
  renderPainterCanvas();
}

function resetPainterView() {
  state.painterZoom = 4;
  state.painterPan = { x: 0, y: 0 };
  renderPainterCanvas();
}

function togglePainterPixelGrid() {
  state.painterShowPixelGrid = !state.painterShowPixelGrid;
  document.getElementById('btnPainterGrid').classList.toggle('active', state.painterShowPixelGrid);
  renderPainterCanvas();
}

function togglePainterMapBorders() {
  state.painterShowMapBorders = !state.painterShowMapBorders;
  document.getElementById('btnPainterMapBorders').classList.toggle('active', state.painterShowMapBorders);
  renderPainterCanvas();
}

function plotBresenham(x0, y0, x1, y1, callback) {
  let dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1;
  let dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  while (true) {
    callback(x0, y0);
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x0 += sx; }
    if (e2 <= dx) { err += dx; y0 += sy; }
  }
}

function floodFill(startX, startY, encodedReplacement) {
  const width = state.mapsW * 128;
  const height = state.mapsH * 128;
  const buf = state.pixelBuffer;
  const targetVal = buf[startY * width + startX];
  if (targetVal === encodedReplacement) return;

  const stack = [[startX, startY]];
  while (stack.length > 0) {
    const [x, y] = stack.pop();
    if (x < 0 || x >= width || y < 0 || y >= height) continue;
    const idx = y * width + x;
    if (buf[idx] !== targetVal) continue;
    buf[idx] = encodedReplacement;
    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
}

/* ==========================================================================
   12. KEYBIND EDITOR MODAL & GLOBAL KEYBOARD DISPATCHER
   ========================================================================== */
function refreshAllKeybindBadges() {
  document.querySelectorAll('[data-kbd]').forEach(el => {
    const actionId = el.getAttribute('data-kbd');
    el.textContent = formatComboDisplay(state.keybinds[actionId]);
  });
}

function openKeybindsModal() {
  state.listeningActionId = null;
  renderKeybindsModalList();
  document.getElementById('keybindsModal').classList.add('open');
}

function closeKeybindsModal() {
  state.listeningActionId = null;
  document.getElementById('keybindsModal').classList.remove('open');
  refreshAllKeybindBadges();
}

function startListeningKeybind(actionId) {
  state.listeningActionId = actionId;
  renderKeybindsModalList();
}

function resetKeybindsToDefault() {
  KEYBIND_ACTIONS.forEach(a => { state.keybinds[a.id] = a.defaultCombo; });
  state.listeningActionId = null;
  saveKeybinds();
  renderKeybindsModalList();
  refreshAllKeybindBadges();
  showToast('Restored default Painter keybinds');
}

function exportKeybindsJSON() {
  downloadBlob(new Blob([JSON.stringify(state.keybinds, null, 2)], { type: 'application/json' }), 'mapart-painter-keybinds.json');
  showToast('Exported custom keybinds profile');
}

function importKeybindsJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      KEYBIND_ACTIONS.forEach(a => {
        if (typeof parsed[a.id] === 'string') {
          state.keybinds[a.id] = parsed[a.id];
        }
      });
      saveKeybinds();
      renderKeybindsModalList();
      refreshAllKeybindBadges();
      showToast('Imported custom keybinds profile');
    } catch (err) {
      showToast('Invalid keybinds JSON file');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

function renderKeybindsModalList() {
  const container = document.getElementById('keybindsListContainer');

  const usageCount = {};
  Object.values(state.keybinds).forEach(combo => {
    if (combo) usageCount[combo] = (usageCount[combo] || 0) + 1;
  });

  container.innerHTML = KEYBIND_ACTIONS.map(action => {
    const combo = state.keybinds[action.id];
    const isListening = state.listeningActionId === action.id;
    const hasConflict = combo && usageCount[combo] > 1;

    return `
      <div class="keybind-row ${hasConflict ? 'conflict' : ''}">
        <div>
          <div class="keybind-action-title">
            ${action.label}
            ${hasConflict ? '<span style="color:#fca5a5;font-size:11px;margin-left:6px;">(Conflict)</span>' : ''}
          </div>
          <div class="keybind-action-desc">${action.desc}</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button class="keybind-pill ${isListening ? 'listening' : ''}" onclick="startListeningKeybind('${action.id}')">
            ${isListening ? 'Press any key...' : formatComboDisplay(combo)}
          </button>
          <button class="btn btn-icon" title="Unbind key" onclick="unbindAction('${action.id}')">✕</button>
        </div>
      </div>
    `;
  }).join('');
}

function unbindAction(actionId) {
  state.keybinds[actionId] = '';
  state.listeningActionId = null;
  saveKeybinds();
  renderKeybindsModalList();
  refreshAllKeybindBadges();
}

function executePainterShortcut(actionId) {
  switch (actionId) {
    case 'tool_pencil': selectPainterTool('pencil'); break;
    case 'tool_line': selectPainterTool('line'); break;
    case 'tool_rect': selectPainterTool('rect'); break;
    case 'tool_fill': selectPainterTool('fill'); break;
    case 'tool_picker': selectPainterTool('picker'); break;
    case 'tool_eraser': selectPainterTool('eraser'); break;
    case 'undo': painterUndo(); break;
    case 'redo': painterRedo(); break;
    case 'shade_bright': setPainterShade(2); break;
    case 'shade_normal': setPainterShade(1); break;
    case 'shade_dark': setPainterShade(0); break;
    case 'brush_inc': changeBrushSizeBy(1); break;
    case 'brush_dec': changeBrushSizeBy(-1); break;
    case 'toggle_pixel_grid': togglePainterPixelGrid(); break;
    case 'toggle_map_grid': togglePainterMapBorders(); break;
    case 'zoom_in': adjustPainterZoom(1); break;
    case 'zoom_out': adjustPainterZoom(-1); break;
    case 'reset_view': resetPainterView(); break;
    case 'open_keybinds': openKeybindsModal(); break;
  }
}

/* ==========================================================================
   13. MAPARTCRAFT PRESET SYSTEM & BLOCK SELECTION TILES
   ========================================================================== */
function loadCustomPresetsFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOM_PRESETS);
    if (raw) {
      state.customPresets = JSON.parse(raw) || {};
    }
  } catch (e) {
    state.customPresets = {};
  }
}

function saveCustomPresetsToStorage() {
  try {
    localStorage.setItem(STORAGE_CUSTOM_PRESETS, JSON.stringify(state.customPresets));
  } catch (e) { /* ignore */ }
}

function refreshPresetDropdownUI() {
  const optgroup = document.getElementById('customPresetsOptgroup');
  const selectEl = document.getElementById('presetSelect');
  const delBtn = document.getElementById('btnDeletePreset');
  if (!optgroup || !selectEl) return;

  const names = Object.keys(state.customPresets).sort((a, b) => a.localeCompare(b));
  optgroup.innerHTML = names.map(name =>
    `<option value="custom:${name.replace(/"/g, '&quot;')}">${name}</option>`
  ).join('');

  if (state.activePresetKey && Array.from(selectEl.options).some(o => o.value === state.activePresetKey)) {
    selectEl.value = state.activePresetKey;
  } else {
    selectEl.value = '';
  }

  delBtn.disabled = !state.activePresetKey.startsWith('custom:');
}

function openSavePresetModal() {
  const input = document.getElementById('newPresetNameInput');
  input.value = state.activePresetKey.startsWith('custom:') ? state.activePresetKey.slice(7) : '';
  document.getElementById('savePresetModal').classList.add('open');
  setTimeout(() => { input.focus(); input.select(); }, 30);
}

function closeSavePresetModal() {
  document.getElementById('savePresetModal').classList.remove('open');
}

function confirmSavePreset() {
  const name = (document.getElementById('newPresetNameInput').value || '').trim();
  if (!name) {
    showToast('Please enter a preset name');
    return;
  }
  state.customPresets[name] = JSON.parse(JSON.stringify(state.paletteConfig));
  state.activePresetKey = `custom:${name}`;
  saveCustomPresetsToStorage();
  refreshPresetDropdownUI();
  closeSavePresetModal();
  showToast(`Saved preset "${name}"`);
}

function deleteSelectedCustomPreset() {
  if (!state.activePresetKey.startsWith('custom:')) return;
  const name = state.activePresetKey.slice(7);
  delete state.customPresets[name];
  state.activePresetKey = '';
  saveCustomPresetsToStorage();
  refreshPresetDropdownUI();
  showToast(`Deleted custom preset "${name}"`);
}

function onPresetSelectChange(value) {
  if (!value) return;
  state.activePresetKey = value;

  if (value.startsWith('builtin:')) {
    applyBuiltInPreset(value.slice(8));
  } else if (value.startsWith('custom:')) {
    const name = value.slice(7);
    const saved = state.customPresets[name];
    if (saved) {
      MAP_COLORS.forEach(mc => {
        if (saved[mc.id]) {
          state.paletteConfig[mc.id].enabled = Boolean(saved[mc.id].enabled);
          if (saved[mc.id].selectedBlock && mc.blocks.includes(saved[mc.id].selectedBlock)) {
            state.paletteConfig[mc.id].selectedBlock = saved[mc.id].selectedBlock;
          }
        }
      });
      renderPaletteManager();
      recomputeMapart();
      showToast(`Loaded custom preset "${name}"`);
    }
  }
  refreshPresetDropdownUI();
}

function applyBuiltInPreset(type) {
  const grayscaleIds = new Set([3, 6, 8, 9, 11, 14, 21, 22, 29, 59]);
  const basicSurvivalIds = new Set([1, 2, 7, 8, 10, 11, 13, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 34, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 59]);

  MAP_COLORS.forEach(mc => {
    if (type === 'everything') {
      state.paletteConfig[mc.id].enabled = mc.id !== 3 && mc.id !== 12;
      state.paletteConfig[mc.id].selectedBlock = mc.blocks[0];
    } else if (type === 'none') {
      state.paletteConfig[mc.id].enabled = false;
    } else if (type === 'grayscale') {
      state.paletteConfig[mc.id].enabled = grayscaleIds.has(mc.id);
    } else if (type === 'carpets') {
      const carpetBlock = mc.blocks.find(b => b.endsWith('_carpet')) || mc.blocks.find(b => b.endsWith('_wool'));
      if (carpetBlock) {
        state.paletteConfig[mc.id].enabled = true;
        state.paletteConfig[mc.id].selectedBlock = carpetBlock;
      } else {
        state.paletteConfig[mc.id].enabled = false;
      }
    } else if (type === 'basic_survival') {
      state.paletteConfig[mc.id].enabled = basicSurvivalIds.has(mc.id);
      state.paletteConfig[mc.id].selectedBlock = mc.blocks[0];
    } else if (type === 'concrete_terracotta') {
      const ctBlock = mc.blocks.find(b => b.includes('concrete') || b.includes('terracotta'));
      if (ctBlock) {
        state.paletteConfig[mc.id].enabled = true;
        state.paletteConfig[mc.id].selectedBlock = ctBlock;
      } else {
        state.paletteConfig[mc.id].enabled = false;
      }
    }
  });

  renderPaletteManager();
  recomputeMapart();
  const labelMap = {
    everything: 'Everything (1.21+ Survival)',
    basic_survival: 'Basic Survival',
    carpets: 'Carpets / Wool',
    concrete_terracotta: 'Concrete & Terracotta',
    grayscale: 'Grayscale',
    none: 'None'
  };
  showToast(`Applied "${labelMap[type] || type}" preset`);
}

function selectBlockTile(colorId, blockId) {
  if (blockId === null) {
    state.paletteConfig[colorId].enabled = false;
  } else {
    state.paletteConfig[colorId].enabled = true;
    state.paletteConfig[colorId].selectedBlock = blockId;
  }
  state.activePresetKey = '';
  refreshPresetDropdownUI();
  renderPaletteManager();
  recomputeMapart();
}

function updateActivePaletteCount() {
  let count = 0;
  for (const id in state.paletteConfig) {
    if (state.paletteConfig[id].enabled) count++;
  }
  document.getElementById('activePaletteCount').textContent = `Active Colors: ${count}`;
}

function renderPaletteManager() {
  const grid = document.getElementById('paletteCardsGrid');
  const query = (document.getElementById('paletteSearch').value || '').toLowerCase().trim();

  const cards = MAP_COLORS.filter(mc => {
    if (!query) return true;
    return mc.name.toLowerCase().includes(query) ||
           mc.blocks.some(b => b.toLowerCase().includes(query) || formatBlockName(b).toLowerCase().includes(query)) ||
           String(mc.id) === query;
  }).map(mc => {
    const cfg = state.paletteConfig[mc.id];
    const s0 = getShadedRGB(mc.rgb, 0);
    const s1 = getShadedRGB(mc.rgb, 1);
    const s2 = getShadedRGB(mc.rgb, 2);

    const blockTilesHtml = mc.blocks.map(b => {
      const isSelected = cfg.enabled && cfg.selectedBlock === b;
      const bName = formatBlockName(b);
      return `
        <button type="button"
                class="mc-block-tile ${isSelected ? 'selected' : ''}"
                title="${bName} (${b})"
                onclick="selectBlockTile(${mc.id}, '${b}')">
          <img class="mc-pixel-art" data-block-id="${b}" src="${getBlockTextureURL(b)}" alt="${bName}" />
        </button>
      `;
    }).join('');

    return `
      <div class="color-card ${cfg.enabled ? 'enabled' : 'disabled'}">
        <div class="color-card-top">
          <div style="min-width:0;">
            <div style="font-weight:600;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">#${mc.id} ${mc.name}</div>
            <div style="font-size:10.5px;color:var(--text-muted);font-family:var(--font-mono);">RGB(${mc.rgb.join(', ')})</div>
          </div>
          <div class="shade-trio" title="Dark (South) / Normal (Flat) / Bright (North) map shades">
            <div style="background:rgb(${s0[0]},${s0[1]},${s0[2]});"></div>
            <div style="background:rgb(${s1[0]},${s1[1]},${s1[2]});"></div>
            <div style="background:rgb(${s2[0]},${s2[1]},${s2[2]});"></div>
          </div>
        </div>

        <div class="mc-block-tiles">
          <button type="button"
                  class="mc-block-tile tile-none ${!cfg.enabled ? 'selected' : ''}"
                  title="Disable #${mc.id} ${mc.name} (None)"
                  onclick="selectBlockTile(${mc.id}, null)">✕</button>
          ${blockTilesHtml}
        </div>

        <div class="selected-block-caption ${cfg.enabled ? '' : 'is-disabled'}">
          <span>Selected: <strong>${cfg.enabled ? formatBlockName(cfg.selectedBlock) : 'Disabled (None)'}</strong></span>
          <span style="font-family:var(--font-mono);font-size:10px;color:var(--text-muted);">${cfg.enabled ? cfg.selectedBlock.replace('minecraft:', '') : ''}</span>
        </div>
      </div>
    `;
  }).join('');

  grid.innerHTML = cards;
  updateActivePaletteCount();
}

function exportPresetJSON() {
  const preset = {
    format: 'mapart-helper-preset-v1',
    shadingMode: document.getElementById('shadingMode').value,
    colorMetric: document.getElementById('colorMetric').value,
    ditherAlgorithm: document.getElementById('ditherAlgo').value,
    ditherStrength: parseInt(document.getElementById('ditherStrength').value),
    colors: state.paletteConfig
  };
  downloadBlob(new Blob([JSON.stringify(preset, null, 2)], { type: 'application/json' }), 'mapart-helper-preset.json');
  showToast('Exported Mapart Helper preset JSON');
}

function importPresetJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const data = JSON.parse(e.target.result);
      if (data.colors) {
        for (const id in data.colors) {
          if (state.paletteConfig[id]) {
            state.paletteConfig[id].enabled = Boolean(data.colors[id].enabled);
            if (data.colors[id].selectedBlock) {
              state.paletteConfig[id].selectedBlock = data.colors[id].selectedBlock;
            }
          }
        }
      }
      if (data.shadingMode) document.getElementById('shadingMode').value = data.shadingMode;
      if (data.colorMetric) document.getElementById('colorMetric').value = data.colorMetric;
      if (data.ditherAlgorithm) document.getElementById('ditherAlgo').value = data.ditherAlgorithm;
      if (typeof data.ditherStrength === 'number') {
        setSliderValue('ditherStrength', data.ditherStrength, false);
      }
      state.activePresetKey = '';
      refreshPresetDropdownUI();
      renderPaletteManager();
      recomputeMapart();
      showToast('Imported preset JSON successfully');
    } catch (err) {
      showToast('Invalid preset JSON file');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

/* ==========================================================================
   14. BINARY NBT WRITER, GZIP, ZIP ARCHIVER & DIRECTORY PICKER HELPERS
   ========================================================================== */
class NBTWriter {
  constructor() { this.bytes = []; }

  writeByte(v) { this.bytes.push(v & 0xff); }

  writeShort(v) { this.bytes.push((v >> 8) & 0xff, v & 0xff); }

  writeInt(v) {
    this.bytes.push((v >>> 24) & 0xff, (v >>> 16) & 0xff, (v >>> 8) & 0xff, v & 0xff);
  }

  writeLong(bigIntVal) {
    const n = BigInt(bigIntVal);
    const hi = Number((n >> 32n) & 0xffffffffn);
    const lo = Number(n & 0xffffffffn);
    this.writeInt(hi);
    this.writeInt(lo);
  }

  writeString(str) {
    const enc = new TextEncoder().encode(str);
    this.writeShort(enc.length);
    for (let i = 0; i < enc.length; i++) this.bytes.push(enc[i]);
  }

  writeTagHeader(type, name) {
    this.writeByte(type);
    this.writeString(name);
  }

  writeByteTag(name, val) {
    this.writeTagHeader(1, name);
    this.writeByte(val);
  }

  writeShortTag(name, val) {
    this.writeTagHeader(2, name);
    this.writeShort(val);
  }

  writeIntTag(name, val) {
    this.writeTagHeader(3, name);
    this.writeInt(val);
  }

  writeLongTag(name, val) {
    this.writeTagHeader(4, name);
    this.writeLong(val);
  }

  writeStringTag(name, val) {
    this.writeTagHeader(8, name);
    this.writeString(val);
  }

  writeByteArrayTag(name, arr) {
    this.writeTagHeader(7, name);
    this.writeInt(arr.length);
    for (let i = 0; i < arr.length; i++) this.writeByte(arr[i]);
  }

  writeIntArrayTag(name, arr) {
    this.writeTagHeader(11, name);
    this.writeInt(arr.length);
    for (let i = 0; i < arr.length; i++) this.writeInt(arr[i]);
  }

  writeLongArrayTag(name, bigIntArr) {
    this.writeTagHeader(12, name);
    this.writeInt(bigIntArr.length);
    for (let i = 0; i < bigIntArr.length; i++) this.writeLong(bigIntArr[i]);
  }

  writeEnd() {
    this.writeByte(0);
  }

  toUint8Array() {
    return new Uint8Array(this.bytes);
  }
}

async function gzipBytes(rawBytes) {
  const input = rawBytes instanceof Uint8Array ? new Uint8Array(rawBytes) : new Uint8Array(rawBytes);
  if ('CompressionStream' in window) {
    const cs = new CompressionStream('gzip');
    const outPromise = new Response(cs.readable).arrayBuffer();
    const writer = cs.writable.getWriter();
    await writer.write(input);
    await writer.close();
    const buf = await outPromise;
    return new Uint8Array(buf);
  }
  return input;
}

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC32_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function buildStoredZipUint8Array(entries) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.name);
    const data = entry.data instanceof Uint8Array ? entry.data : new Uint8Array(entry.data);
    const checksum = crc32(data);
    const size = data.length;

    const lh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0x0021, true);
    lv.setUint32(14, checksum, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    lh.set(nameBytes, 30);

    localParts.push(lh, data);

    const ch = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0x0021, true);
    cv.setUint32(16, checksum, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    ch.set(nameBytes, 46);

    centralParts.push(ch);
    offset += lh.length + data.length;
  }

  let centralSize = 0;
  for (const c of centralParts) centralSize += c.length;

  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const totalLen = offset + centralSize + eocd.length;
  const out = new Uint8Array(totalLen);
  let pos = 0;
  for (const part of localParts) { out.set(part, pos); pos += part.length; }
  for (const part of centralParts) { out.set(part, pos); pos += part.length; }
  out.set(eocd, pos);
  return out;
}

function encodeVarInt(value) {
  const out = [];
  let v = value >>> 0;
  while (true) {
    if ((v & ~0x7f) === 0) {
      out.push(v);
      break;
    }
    out.push((v & 0x7f) | 0x80);
    v >>>= 7;
  }
  return out;
}

/* ==========================================================================
   15. MAPARTCRAFT-STYLE SUPPORT BLOCK BUILDER & MULTI-FORMAT SCHEMATIC ENCODERS
   ========================================================================== */
function getExportSettings() {
  return {
    format: document.getElementById('exportFormatSelect')?.value || 'litematic',
    splitMode: document.getElementById('exportSplitMode')?.value || 'single',
    supportMode: document.getElementById('supportBlockMode')?.value || 'needed',
    supportBlock: document.getElementById('supportBlockId')?.value || 'minecraft:cobblestone',
    extraSupport: Boolean(document.getElementById('extraSupportLayer')?.checked)
  };
}

function onExportOptionChange() {
  const cfg = getExportSettings();
  const iconEl = document.getElementById('supportBlockPreviewIcon');
  if (iconEl) iconEl.src = getBlockTextureURL(cfg.supportBlock);

  const ext = cfg.format === 'litematic' ? '.litematic' : cfg.format === 'schem' ? '.schem' : '.nbt';
  const mainBtn = document.getElementById('btnMainExportSchematic');
  const hintEl = document.getElementById('exportSplitHint');

  if (mainBtn) {
    if (cfg.splitMode === 'zip') {
      mainBtn.textContent = `⬇ Download Split 1×1 ${ext} (.zip)`;
    } else if (cfg.splitMode === 'folder') {
      mainBtn.textContent = `⬇ Download Split 1×1 ${ext} Files`;
    } else {
      mainBtn.textContent = `⬇ Download ${ext} File`;
    }
  }

  if (hintEl) {
    if (cfg.splitMode === 'zip') {
      hintEl.textContent = `Packages ${state.mapsW * state.mapsH} individual 128×128 tile ${ext} files into a single .zip archive.`;
    } else if (cfg.splitMode === 'folder') {
      if (('showDirectoryPicker' in window) && window.location.protocol !== 'file:') {
        hintEl.textContent = `Opens your folder picker to save ${state.mapsW * state.mapsH} individual ${ext} files directly into a folder (unzipped).`;
      } else {
        hintEl.textContent = `Running from file:// or without Directory Picker—will download each 1×1 ${ext} file individually (unzipped).`;
      }
    } else {
      hintEl.textContent = `Exports the full ${state.mapsW}×${state.mapsH} mapart (${state.mapsW * 128}×${state.mapsH * 128} px) as a single schematic file.`;
    }
  }

  updateExportScreenStats();
} 

function applyValleyStaircasingToColumn(columnBlocks, isSupportBlock) {
  // Sort by z ascending, then y descending (matches MapartCraft)
  columnBlocks.sort((a, b) => {
    if (a.z !== b.z) return a.z - b.z;
    return b.y - a.y;
  });

  const plateaus = [{ startIndex: 0, endIndex: 0 }];
  let ascending = false;
  let currentPlateauStartIndex = null;
  let visibleBlocksHeight = columnBlocks.length > 0 ? columnBlocks[0].y : 0;

  for (let i = 0; i < columnBlocks.length; i++) {
    const blk = columnBlocks[i];
    if (isSupportBlock(blk)) continue;

    if (ascending && blk.y < visibleBlocksHeight) {
      ascending = false;
      plateaus.push({
        startIndex: currentPlateauStartIndex,
        endIndex: i,
      });
    } else if (blk.y > visibleBlocksHeight) {
      ascending = true;
      currentPlateauStartIndex = i;
    }
    visibleBlocksHeight = blk.y;
  }

  plateaus.push({ startIndex: columnBlocks.length, endIndex: columnBlocks.length });

  const nonPlateauPulldownHeights = [Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER];
  while (plateaus.length !== 1) {
    let pullDownHeight = Number.MAX_SAFE_INTEGER;
    for (let i = plateaus[0].endIndex; i < plateaus[1].startIndex; i++) {
      if (columnBlocks[i].y < pullDownHeight) pullDownHeight = columnBlocks[i].y;
    }
    for (let i = plateaus[0].endIndex; i < plateaus[1].startIndex; i++) {
      columnBlocks[i].y -= pullDownHeight;
    }
    nonPlateauPulldownHeights[1] = pullDownHeight;

    const plateauPulldownHeight = Math.min(nonPlateauPulldownHeights[0], nonPlateauPulldownHeights[1]);
    for (let i = plateaus[0].startIndex; i < plateaus[0].endIndex; i++) {
      columnBlocks[i].y -= plateauPulldownHeight;
    }

    plateaus.shift();
    nonPlateauPulldownHeights[0] = nonPlateauPulldownHeights[1];
  }
}

function buildMapartVoxelVolume(xStart, xEnd, zStart, zEnd, shadingMode, supportMode, supportBlockId, extraSupport) {
  const is3D = shadingMode === '3d';
  const isValley = shadingMode === 'valley';
  const useStaircase = is3D || isValley;

  const width = xEnd - xStart;
  const gridZCount = zEnd - zStart;
  const length = gridZCount + 1;
  const fullWidth = state.mapsW * 128;
  const buf = state.pixelBuffer;

  const allPlacedBlocks = [];

  for (let lx = 0; lx < width; lx++) {
    const gx = xStart + lx;
    let currentY = 0;
    const colBlocks = [];

    // Northern noobline at z = 0
    colBlocks.push({ x: lx, y: currentY, z: 0, block: 'minecraft:stone', isSupport: true });
    if (extraSupport) {
      colBlocks.push({ x: lx, y: currentY - 1, z: 0, block: supportBlockId, isSupport: true });
    }

    for (let lz = 0; lz < gridZCount; lz++) {
      const gz = zStart + lz;
      const val = buf ? buf[gz * fullWidth + gx] : -1;
      const shade = val < 0 ? 1 : (val & 3);
      const delta = shade === 2 ? 1 : shade === 0 ? -1 : 0;

      if (useStaircase) {
        currentY += delta;
      }

      const z = lz + 1;

      if (val < 0) {
        if (supportMode === 'all') {
          colBlocks.push({ x: lx, y: currentY - 1, z, block: supportBlockId, isSupport: true });
          if (extraSupport) {
            colBlocks.push({ x: lx, y: currentY - 2, z, block: supportBlockId, isSupport: true });
          }
        }
        continue;
      }

      const colorId = val >> 2;
      const blockName = state.paletteConfig[colorId].selectedBlock;
      colBlocks.push({ x: lx, y: currentY, z, block: blockName, isSupport: false });

      const needsSupport =
        supportMode === 'all' ||
        (supportMode === 'needed' && (GRAVITY_BLOCKS.has(blockName) || NON_SOLID_OR_CARPET_BLOCKS.has(blockName)));

      if (needsSupport) {
        colBlocks.push({ x: lx, y: currentY - 1, z, block: supportBlockId, isSupport: true });
        if (extraSupport) {
          colBlocks.push({ x: lx, y: currentY - 2, z, block: supportBlockId, isSupport: true });
        }
      }
    }

    if (isValley) {
      applyValleyStaircasingToColumn(colBlocks, (b) => b.isSupport);
    }

    if (useStaircase) {
      let minColY = Infinity;
      for (let i = 0; i < colBlocks.length; i++) {
        if (colBlocks[i].y < minColY) minColY = colBlocks[i].y;
      }
      const targetMinY = extraSupport ? 1 : 0;
      const shift = targetMinY - (isFinite(minColY) ? minColY : 0);
      for (let i = 0; i < colBlocks.length; i++) {
        colBlocks[i].y += shift;
      }
    } else if (extraSupport) {
      for (let i = 0; i < colBlocks.length; i++) {
        colBlocks[i].y += 1;
      }
    }

    for (let i = 0; i < colBlocks.length; i++) {
      allPlacedBlocks.push(colBlocks[i]);
    }
  }

  let minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < allPlacedBlocks.length; i++) {
    const y = allPlacedBlocks[i].y;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  if (!isFinite(minY)) {
    minY = 0;
    maxY = 0;
  }

  const height = (maxY - minY) + 1;
  const volumeSize = width * height * length;
  const airBlock = 'minecraft:air';
  const grid = new Array(volumeSize).fill(airBlock);

  const idxAt = (x, y, z) => (((y - minY) * length) + z) * width + x;

  for (let i = 0; i < allPlacedBlocks.length; i++) {
    const b = allPlacedBlocks[i];
    if (!b.isSupport) continue;
    const idx = idxAt(b.x, b.y, b.z);
    if (idx >= 0 && idx < volumeSize) grid[idx] = b.block;
  }
  for (let i = 0; i < allPlacedBlocks.length; i++) {
    const b = allPlacedBlocks[i];
    if (b.isSupport) continue;
    const idx = idxAt(b.x, b.y, b.z);
    if (idx >= 0 && idx < volumeSize) grid[idx] = b.block;
  }

  let nonAirCount = 0;
  for (let i = 0; i < volumeSize; i++) {
    if (grid[i] !== airBlock) nonAirCount++;
  }

  return {
    width,
    height,
    length,
    grid,
    nonAirCount
  };
}

function updateExportScreenStats() {
  const cfg = getExportSettings();
  const shadingMode = document.getElementById('shadingMode')?.value || '2d';
  const tileW = cfg.splitMode === 'single' ? state.mapsW * 128 : 128;
  const tileH = cfg.splitMode === 'single' ? state.mapsH * 128 : 128;
  const vol = buildMapartVoxelVolume(0, tileW, 0, tileH, shadingMode, cfg.supportMode, cfg.supportBlock, cfg.extraSupport);

  const gridEl = document.getElementById('expStatGrid');
  const dimsEl = document.getElementById('expStatDims');
  const blocksEl = document.getElementById('expStatBlocks');
  if (gridEl) gridEl.textContent = `${state.mapsW} × ${state.mapsH}`;
  if (dimsEl) dimsEl.textContent = `${vol.width}×${vol.height}×${vol.length}`;
  if (blocksEl) blocksEl.textContent = vol.nonAirCount.toLocaleString();
}

async function encodeVanillaStructureNBT(vol) {
  const { width, height, length, grid } = vol;
  const paletteList = [];
  const paletteMap = new Map();

  function getIdx(blockName) {
    if (!paletteMap.has(blockName)) {
      paletteMap.set(blockName, paletteList.length);
      paletteList.push(blockName);
    }
    return paletteMap.get(blockName);
  }

  const blocks = [];
  for (let y = 0; y < height; y++) {
    for (let z = 0; z < length; z++) {
      for (let x = 0; x < width; x++) {
        const bName = grid[(y * length + z) * width + x] || 'minecraft:air';
        if (bName === 'minecraft:air') continue;
        blocks.push({ pos: [x, y, z], state: getIdx(bName) });
      }
    }
  }

  const nbt = new NBTWriter();
  nbt.writeTagHeader(10, '');
  nbt.writeIntTag('DataVersion', 3953);
  nbt.writeIntArrayTag('size', [width, height, length]);

  nbt.writeTagHeader(9, 'palette');
  nbt.writeByte(10);
  nbt.writeInt(paletteList.length);
  for (const name of paletteList) {
    nbt.writeStringTag('Name', name);
    nbt.writeEnd();
  }

  nbt.writeTagHeader(9, 'blocks');
  nbt.writeByte(10);
  nbt.writeInt(blocks.length);
  for (const b of blocks) {
    nbt.writeIntArrayTag('pos', b.pos);
    nbt.writeIntTag('state', b.state);
    nbt.writeEnd();
  }

  nbt.writeTagHeader(9, 'entities');
  nbt.writeByte(10);
  nbt.writeInt(0);

  nbt.writeEnd();
  return gzipBytes(nbt.toUint8Array());
}

async function encodeLitematicaBytes(vol, regionName = 'Mapart') {
  const { width, height, length, grid } = vol;
  const paletteList = ['minecraft:air'];
  const paletteMap = new Map([['minecraft:air', 0]]);

  for (let i = 0; i < grid.length; i++) {
    const b = grid[i] || 'minecraft:air';
    if (!paletteMap.has(b)) {
      paletteMap.set(b, paletteList.length);
      paletteList.push(b);
    }
  }

  const bitsPerEntry = Math.max(2, Math.ceil(Math.log2(paletteList.length)));
  const totalEntries = width * height * length;
  const totalBits = BigInt(totalEntries) * BigInt(bitsPerEntry);
  const longCount = Number((totalBits + 63n) / 64n);
  const blockStates = new Array(longCount).fill(0n);

  for (let i = 0; i < totalEntries; i++) {
    const b = grid[i] || 'minecraft:air';
    const val = BigInt(paletteMap.get(b) ?? 0);
    const bitOffset = BigInt(i) * BigInt(bitsPerEntry);
    const startLong = Number(bitOffset >> 6n);
    const startBit = Number(bitOffset & 63n);

    blockStates[startLong] |= (val << BigInt(startBit)) & 0xffffffffffffffffn;
    const bitsInFirst = 64 - startBit;
    if (bitsInFirst < bitsPerEntry && startLong + 1 < longCount) {
      blockStates[startLong + 1] |= val >> BigInt(bitsInFirst);
    }
  }

  const nowMs = Date.now();
  const nbt = new NBTWriter();
  nbt.writeTagHeader(10, '');
  nbt.writeIntTag('Version', 6);
  nbt.writeIntTag('MinecraftDataVersion', 3953);

  nbt.writeTagHeader(10, 'Metadata');
  nbt.writeStringTag('Name', regionName);
  nbt.writeStringTag('Author', 'Mapart Helper Web Studio');
  nbt.writeStringTag('Description', 'Exported from Mapart Helper');
  nbt.writeLongTag('TimeCreated', nowMs);
  nbt.writeLongTag('TimeModified', nowMs);
  nbt.writeIntTag('RegionCount', 1);
  nbt.writeIntTag('TotalVolume', totalEntries);
  nbt.writeIntTag('TotalBlocks', vol.nonAirCount);
  nbt.writeIntArrayTag('EnclosingSize', [width, height, length]);
  nbt.writeEnd();

  nbt.writeTagHeader(10, 'Regions');
  nbt.writeTagHeader(10, regionName);

  nbt.writeTagHeader(10, 'Position');
  nbt.writeIntTag('x', 0);
  nbt.writeIntTag('y', 0);
  nbt.writeIntTag('z', 0);
  nbt.writeEnd();

  nbt.writeTagHeader(10, 'Size');
  nbt.writeIntTag('x', width);
  nbt.writeIntTag('y', height);
  nbt.writeIntTag('z', length);
  nbt.writeEnd();

  nbt.writeTagHeader(9, 'BlockStatePalette');
  nbt.writeByte(10);
  nbt.writeInt(paletteList.length);
  for (const blockId of paletteList) {
    nbt.writeStringTag('Name', blockId);
    nbt.writeEnd();
  }

  nbt.writeLongArrayTag('BlockStates', blockStates);

  nbt.writeTagHeader(9, 'Entities');
  nbt.writeByte(10);
  nbt.writeInt(0);

  nbt.writeTagHeader(9, 'TileEntities');
  nbt.writeByte(10);
  nbt.writeInt(0);

  nbt.writeEnd();
  nbt.writeEnd();
  nbt.writeEnd();

  return gzipBytes(nbt.toUint8Array());
}

async function encodeSpongeSchemBytes(vol) {
  const { width, height, length, grid } = vol;
  const paletteMap = new Map([['minecraft:air', 0]]);
  const paletteEntries = [{ name: 'minecraft:air', id: 0 }];

  for (let i = 0; i < grid.length; i++) {
    const b = grid[i] || 'minecraft:air';
    if (!paletteMap.has(b)) {
      const idx = paletteEntries.length;
      paletteMap.set(b, idx);
      paletteEntries.push({ name: b, id: idx });
    }
  }

  const blockDataBytes = [];
  for (let i = 0; i < grid.length; i++) {
    const b = grid[i] || 'minecraft:air';
    const stateIdx = paletteMap.get(b) ?? 0;
    const varint = encodeVarInt(stateIdx);
    for (const byteVal of varint) blockDataBytes.push(byteVal);
  }

  const nbt = new NBTWriter();
  nbt.writeTagHeader(10, '');
  nbt.writeIntTag('Version', 2);
  nbt.writeIntTag('DataVersion', 3953);
  nbt.writeShortTag('Width', width);
  nbt.writeShortTag('Height', height);
  nbt.writeShortTag('Length', length);
  nbt.writeIntArrayTag('Offset', [0, 0, 0]);

  nbt.writeIntTag('PaletteMax', paletteEntries.length);
  nbt.writeTagHeader(10, 'Palette');
  for (const entry of paletteEntries) {
    nbt.writeIntTag(entry.name, entry.id);
  }
  nbt.writeEnd();

  nbt.writeByteArrayTag('BlockData', blockDataBytes);

  nbt.writeTagHeader(9, 'BlockEntities');
  nbt.writeByte(10);
  nbt.writeInt(0);

  nbt.writeTagHeader(9, 'Entities');
  nbt.writeByte(10);
  nbt.writeInt(0);

  nbt.writeEnd();
  return gzipBytes(nbt.toUint8Array());
}

async function encodeVolumeForFormat(vol, format, labelName) {
  if (format === 'litematic') return encodeLitematicaBytes(vol, labelName);
  if (format === 'schem') return encodeSpongeSchemBytes(vol);
  return encodeVanillaStructureNBT(vol);
}

function getExportBaseName() {
  const raw = document.getElementById('exportBaseName')?.value || 'mapart';
  const cleaned = raw.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '_');
  return cleaned || 'mapart';
}

function getExportNamingMode() {
  return document.getElementById('exportNamingMode')?.value || 'rowcol';
}

function formatDynamicTileName(baseName, mx, my, mapsW, mapsH, mode = 'rowcol') {
  const totalMaps = mapsW * mapsH;
  const padTotal = Math.max(2, String(totalMaps).length);
  const padW = Math.max(2, String(mapsW).length);
  const padH = Math.max(2, String(mapsH).length);
  const colNum = String(mx + 1).padStart(padW, '0');
  const rowNum = String(my + 1).padStart(padH, '0');

  if (mode === 'xz') {
    return `${baseName} X${colNum} Z${rowNum}`;
  }
  if (mode === 'seq') {
    const seq = String(mx * mapsH + my + 1).padStart(padTotal, '0');
    const tot = String(totalMaps).padStart(padTotal, '0');
    return `${baseName} ${seq} of ${tot}`;
  }
  // Column (C / West-to-East) first, then Row (R / North-to-South), 1-indexed
  return `${baseName} C${colNum}R${rowNum}`;
}

async function exportSchematic() {
  try {
    if (!state.pixelBuffer) {
      state.pixelBuffer = new Int16Array(state.mapsW * 128 * state.mapsH * 128).fill(-1);
    }

    const cfg = getExportSettings();
    const baseName = getExportBaseName();
    const namingMode = getExportNamingMode();
    const shadingMode = document.getElementById('shadingMode')?.value || '2d';
    const ext = cfg.format === 'litematic' ? '.litematic' : cfg.format === 'schem' ? '.schem' : '.nbt';
    const mime = 'application/octet-stream';

    if (cfg.splitMode === 'single') {
      const vol = buildMapartVoxelVolume(0, state.mapsW * 128, 0, state.mapsH * 128, shadingMode, cfg.supportMode, cfg.supportBlock, cfg.extraSupport);
      const bytes = await encodeVolumeForFormat(vol, cfg.format, `${baseName}_${state.mapsW}x${state.mapsH}`);
      const filename = `${baseName}_${state.mapsW}x${state.mapsH}${ext}`;
      downloadBlob(new Blob([bytes], { type: mime }), filename);
      showToast(`Exported ${filename} (${vol.nonAirCount.toLocaleString()} blocks)`);
      return;
    }

    const files = [];
    for (let mx = 0; mx < state.mapsW; mx++) {
      for (let my = 0; my < state.mapsH; my++) {
        const x0 = mx * 128;
        const z0 = my * 128;
        const vol = buildMapartVoxelVolume(x0, x0 + 128, z0, z0 + 128, shadingMode, cfg.supportMode, cfg.supportBlock, cfg.extraSupport);
        const tileLabel = formatDynamicTileName(baseName, mx, my, state.mapsW, state.mapsH, namingMode);
        const bytes = await encodeVolumeForFormat(vol, cfg.format, tileLabel);
        files.push({
          name: `${tileLabel}${ext}`,
          bytes
        });
      }
    }

    if (cfg.splitMode === 'zip') {
      const zipBytes = buildStoredZipUint8Array(files.map(f => ({ name: f.name, data: f.bytes })));
      const zipName = `${baseName}_${state.mapsW}x${state.mapsH}_1x1_tiles_${cfg.format}.zip`;
      downloadBlob(new Blob([zipBytes], { type: 'application/zip' }), zipName);
      showToast(`Exported ${files.length} 1×1 tiles in "${zipName}"`);
      return;
    }

    if (cfg.splitMode === 'folder') {
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        setTimeout(() => {
          downloadBlob(new Blob([f.bytes], { type: mime }), f.name);
        }, i * 160);
      }
      showToast(`Downloading ${files.length} individual ${ext} files (unzipped)`);
    }
  } catch (err) {
    console.error('Schematic export failed:', err);
    showToast(`Export error: ${err && err.message ? err.message : 'Unable to generate schematic'}`);
  }
}

function exportMaterialsTXT() {
  if (!currentMaterials.length) return;
  const lines = [
    `Mapart Helper — Material List (${state.mapsW}x${state.mapsH} maps | ${state.mapsW * 128}x${state.mapsH * 128} px)`,
    `====================================================================`,
    ...currentMaterials.map(m => `${m.blockName.padEnd(28)} | ${String(m.count).padStart(7)} | ${formatStacksAndShulkers(m.count)}`)
  ];
  downloadBlob(new Blob([lines.join('\n')], { type: 'text/plain' }), 'mapart-materials.txt');
}

function exportMaterialsCSV() {
  if (!currentMaterials.length) return;
  const rows = [
    ['ColorID', 'MapColor', 'BlockID', 'BlockName', 'TotalItems', 'ShulkerStacksBreakdown'].join(','),
    ...currentMaterials.map(m => [m.colorId, `"${m.colorName}"`, m.blockId, `"${m.blockName}"`, m.count, `"${formatStacksAndShulkers(m.count)}"`].join(','))
  ];
  downloadBlob(new Blob([rows.join('\n')], { type: 'text/csv' }), 'mapart-materials.csv');
}

function exportMaterialsJSON() {
  if (!currentMaterials.length) return;
  downloadBlob(new Blob([JSON.stringify(currentMaterials, null, 2)], { type: 'application/json' }), 'mapart-materials.json');
}

function exportMapPNG() {
  if (!state.pixelBuffer) return;
  const width = state.mapsW * 128;
  const height = state.mapsH * 128;
  const off = document.createElement('canvas');
  off.width = width;
  off.height = height;
  const ctx = off.getContext('2d');
  const out = ctx.createImageData(width, height);

  for (let i = 0; i < state.pixelBuffer.length; i++) {
    const val = state.pixelBuffer[i];
    const p = i * 4;
    if (val < 0) continue;
    const rgb = getShadedRGB(MAP_COLORS[(val >> 2) - 1].rgb, val & 3);
    out.data[p] = rgb[0];
    out.data[p + 1] = rgb[1];
    out.data[p + 2] = rgb[2];
    out.data[p + 3] = 255;
  }
  ctx.putImageData(out, 0, 0);
  off.toBlob(blob => {
    downloadBlob(blob, `mapart_${state.mapsW}x${state.mapsH}.png`);
    showToast('Exported lossless mapart .PNG');
  });
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ==========================================================================
   16. SCREEN SWITCHING, MOUSE/WHEEL & GLOBAL KEYBIND LISTENERS
   ========================================================================== */
function switchScreen(screenName) {
  state.activeScreen = screenName;
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.screen === screenName);
  });
  document.querySelectorAll('.screen').forEach(sec => {
    sec.classList.toggle('active', sec.id === `screen-${screenName}`);
  });

  if (screenName === 'editor') {
    renderEditorCanvas();
    rebuildMaterialList();
  } else if (screenName === 'painter') {
    renderUsedSwatchesBar();
    renderPainterPalette();
    renderPainterCanvas();
  } else if (screenName === 'palette') {
    refreshPresetDropdownUI();
    renderPaletteManager();
  } else if (screenName === 'export') {
    onExportOptionChange();
  }
}

let toastTimeout = null;
function showToast(msg) {
  const el = document.getElementById('toastBanner');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => el.classList.remove('show'), 3400);
}

function updateDynamicCursor(clientX, clientY, opts = {}) {
  const cursorEl = document.getElementById('studioCursor');
  const tagEl = document.getElementById('studioCursorTag');
  const iconEl = document.getElementById('studioCursorIcon');
  const labelEl = document.getElementById('studioCursorLabel');
  if (!cursorEl) return;

  if (typeof clientX === 'number' && typeof clientY === 'number') {
    state.cursorPos = { x: clientX, y: clientY };
  }
  if (typeof opts.visible === 'boolean') state.cursorVisible = opts.visible;
  if (typeof opts.pressed === 'boolean') state.cursorPressed = opts.pressed;
  if (opts.mode) state.cursorMode = opts.mode;

  cursorEl.style.transform = `translate3d(${state.cursorPos.x}px, ${state.cursorPos.y}px, 0)`;
  cursorEl.dataset.mode = state.cursorMode;
  cursorEl.classList.toggle('visible', state.cursorVisible);
  cursorEl.classList.toggle('pressed', state.cursorPressed);

  if (opts.label) {
    labelEl.textContent = opts.label;
    tagEl.classList.toggle('has-icon', Boolean(opts.iconUrl));
    if (opts.iconUrl && iconEl) {
      iconEl.src = opts.iconUrl;
    }
    cursorEl.classList.add('has-tag');
  } else {
    cursorEl.classList.remove('has-tag', 'has-icon');
  }
}

function initDynamicCursor() {
  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
  document.body.classList.add('custom-cursor-active');

  window.addEventListener('mousemove', e => {
    const target = e.target;
    const isScrub = target && target.closest && target.closest('.num-pill');
    const isCanvas = target && (target.id === 'editorCanvas' || target.id === 'painterCanvas');

    if (isScrub) {
      updateDynamicCursor(e.clientX, e.clientY, {
        visible: true,
        mode: 'scrub',
        label: 'Drag or Scroll to Adjust'
      });
      return;
    }

    if (state.spaceDown && state.activeScreen === 'painter') {
      updateDynamicCursor(e.clientX, e.clientY, {
        visible: true,
        mode: 'pan',
        label: 'Pan Canvas'
      });
      return;
    }

    if (!isCanvas) {
      updateDynamicCursor(e.clientX, e.clientY, {
        visible: true,
        mode: 'default',
        label: ''
      });
    }
  });

  window.addEventListener('mousedown', e => {
    if (e.button === 0) updateDynamicCursor(e.clientX, e.clientY, { pressed: true });
  });

  window.addEventListener('mouseup', e => {
    updateDynamicCursor(e.clientX, e.clientY, { pressed: false });
  });

  document.addEventListener('mouseleave', () => {
    state.painterHover = null;
    state.editorHover = null;
    updateDynamicCursor(-120, -120, { visible: false });
  });
}

function switchScreen(screenName) {
  state.activeScreen = screenName;
  state.painterHover = null;
  state.editorHover = null;
  state.isPanningPainter = false;
  state.spaceDown = false;
  updateDynamicCursor(state.cursorPos.x, state.cursorPos.y, {
    mode: 'default',
    pressed: false
  });

  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.screen === screenName);
  });
  document.querySelectorAll('.screen').forEach(sec => {
    sec.classList.toggle('active', sec.id === `screen-${screenName}`);
  });

  if (screenName === 'editor') {
    renderEditorCanvas();
    rebuildMaterialList();
  } else if (screenName === 'painter') {
    renderUsedSwatchesBar();
    renderPainterPalette();
    renderPainterCanvas();
  } else if (screenName === 'palette') {
    refreshPresetDropdownUI();
    renderPaletteManager();
  } else if (screenName === 'export') {
    onExportOptionChange();
  }
}

let cursorRafId = null;

function applyCursorDomState() {
  cursorRafId = null;
  const cursorEl = document.getElementById('studioCursor');
  if (!cursorEl) return;

  cursorEl.style.transform = `translate3d(${state.cursorPos.x}px, ${state.cursorPos.y}px, 0)`;
  cursorEl.dataset.mode = state.cursorMode;
  cursorEl.classList.toggle('visible', state.cursorVisible);
  cursorEl.classList.toggle('pressed', state.cursorPressed);
}

function updateDynamicCursor(clientX, clientY, opts = {}) {
  if (typeof clientX === 'number' && typeof clientY === 'number') {
    state.cursorPos.x = clientX;
    state.cursorPos.y = clientY;
  }
  if (typeof opts.visible === 'boolean') state.cursorVisible = opts.visible;
  if (typeof opts.pressed === 'boolean') state.cursorPressed = opts.pressed;
  if (opts.mode) state.cursorMode = opts.mode;

  if (!cursorRafId) {
    cursorRafId = requestAnimationFrame(applyCursorDomState);
  }
}

function resolvePainterCursorMode() {
  if (state.isPanningPainter || state.spaceDown) return 'pan';
  if (state.painterTool === 'eraser') return 'erase';
  if (state.painterTool === 'picker') return 'picker';
  if (state.painterTool === 'fill') return 'fill';
  if (state.painterTool === 'line' || state.painterTool === 'rect') return 'shape';
  return 'paint';
}

function initDynamicCursor() {
  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
  document.body.classList.add('custom-cursor-active');

  window.addEventListener('mousedown', e => {
    if (e.button === 0) updateDynamicCursor(e.clientX, e.clientY, { visible: true, pressed: true });
  });

  window.addEventListener('mouseup', e => {
    updateDynamicCursor(e.clientX, e.clientY, { pressed: false });
  });

  document.addEventListener('mouseleave', () => {
    state.painterHover = null;
    state.editorHover = null;
    state.isPanningPainter = false;
    updateDynamicCursor(-120, -120, { visible: false, pressed: false, mode: 'default' });
  });
}

function setupCanvasInteractions() {
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('imageInput');

  fileInput.addEventListener('change', e => {
    if (e.target.files && e.target.files[0]) handleImageFile(e.target.files[0]);
  });

  dropzone.addEventListener('dragover', e => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone.addEventListener('drop', e => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  });

  function handleImageFile(file) {
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        state.sourceImage = img;
        recomputeMapart();
        showToast(`Loaded "${file.name}" (${img.width}×${img.height})`);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  window.addEventListener('paste', e => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'select' || tag === 'textarea' || e.target?.isContentEditable) return;
    if (document.getElementById('keybindsModal').classList.contains('open')) return;
    if (document.getElementById('savePresetModal').classList.contains('open')) return;

    const items = e.clipboardData && e.clipboardData.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      if (items[i].type && items[i].type.startsWith('image/')) {
        const blob = items[i].getAsFile();
        if (blob) {
          e.preventDefault();
          dropzone.classList.add('paste-flash');
          setTimeout(() => dropzone.classList.remove('paste-flash'), 250);
          handleImageFile(new File([blob], 'pasted-image.png', { type: blob.type || 'image/png' }));
          break;
        }
      }
    }
  });

  const editorStage = document.getElementById('editorStage');
  const editorCanvas = document.getElementById('editorCanvas');
  let isPanningEditor = false;
  let panStart = { x: 0, y: 0 };

  editorStage.addEventListener('mousedown', e => {
    if (e.button !== 0 && e.button !== 1) return;
    isPanningEditor = true;
    panStart = { x: e.clientX - state.editorPan.x, y: e.clientY - state.editorPan.y };
    updateDynamicCursor(e.clientX, e.clientY, { visible: true, mode: 'pan' });
  });

  editorStage.addEventListener('wheel', e => {
    e.preventDefault();
    const current = getEditorNumericScale();
    const next = current * (e.deltaY < 0 ? 1.15 : 0.87);
    zoomEditorAtPoint(next, e.clientX, e.clientY);
  }, { passive: false });

  editorCanvas.addEventListener('mousemove', e => {
    if (isPanningEditor) return;
    const rect = editorCanvas.getBoundingClientRect();
    const width = state.mapsW * 128;
    const height = state.mapsH * 128;
    const px = Math.floor(((e.clientX - rect.left) / rect.width) * width);
    const pz = Math.floor(((e.clientY - rect.top) / rect.height) * height);

    if (px >= 0 && px < width && pz >= 0 && pz < height && state.pixelBuffer) {
      state.editorHover = { x: px, z: pz, width, height };
      renderEditorCanvas();

      const val = state.pixelBuffer[pz * width + px];
      const tileX = Math.floor(px / 128);
      const tileZ = Math.floor(pz / 128);
      const status = document.getElementById('editorHoverStatus');

      if (val < 0) {
        status.innerHTML = `<span>X: ${px}, Z: ${pz} (Map [${tileX},${tileZ}]) • Air / Transparent</span>`;
      } else {
        const colorId = val >> 2;
        const shade = val & 3;
        const mc = MAP_COLORS[colorId - 1];
        const blockId = state.paletteConfig[colorId].selectedBlock;
        const blockName = formatBlockName(blockId);
        status.innerHTML = `
          <img class="swatch-inline mc-pixel-art" src="${getBlockTextureURL(blockId)}" alt="" />
          <span>X: ${px}, Z: ${pz} (Map [${tileX},${tileZ}]) • <strong>${blockName}</strong> (#${colorId} ${mc.name}, ${SHADE_NAMES[shade]})</span>
        `;
      }
    }
  });

  editorCanvas.addEventListener('mouseleave', () => {
    state.editorHover = null;
    renderEditorCanvas();
  });

  const painterStage = document.getElementById('painterStage');
  const painterCanvas = document.getElementById('painterCanvas');
  let isPainting = false;
  let painterPanStart = { x: 0, y: 0 };
  let shapeStart = null;
  let lastPaintPoint = null;
  let painterRenderRaf = null;

  function schedulePainterRender(preview = null) {
    if (preview) {
      if (painterRenderRaf) {
        cancelAnimationFrame(painterRenderRaf);
        painterRenderRaf = null;
      }
      renderPainterCanvas(preview);
      return;
    }
    if (painterRenderRaf) return;
    painterRenderRaf = requestAnimationFrame(() => {
      painterRenderRaf = null;
      renderPainterCanvas();
    });
  }

  painterStage.addEventListener('contextmenu', e => e.preventDefault());
  painterStage.addEventListener('wheel', e => {
    e.preventDefault();
    adjustPainterZoom(e.deltaY < 0 ? 1 : -1, e.clientX, e.clientY);
  }, { passive: false });

  painterStage.addEventListener('mousedown', e => {
    if (e.button === 1 || state.spaceDown || e.target === painterStage) {
      state.isPanningPainter = true;
      state.painterHover = null;
      painterPanStart = { x: e.clientX - state.painterPan.x, y: e.clientY - state.painterPan.y };
      updateDynamicCursor(e.clientX, e.clientY, { visible: true, mode: 'pan' });
      schedulePainterRender();
    }
  });

  function getPainterCoords(e) {
    if (state.activeScreen !== 'painter') return { x: -1, y: -1, width: 0, height: 0 };
    const rect = painterCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return { x: -1, y: -1, width: 0, height: 0 };
    const width = state.mapsW * 128;
    const height = state.mapsH * 128;
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * width);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * height);
    return { x, y, width, height };
  }

  function writePixelWithSymmetry(px, py, width, height, encodedVal) {
    const points = [[px, py]];
    if (state.mirrorX) points.push([width - 1 - px, py]);
    if (state.mirrorY) points.push([px, height - 1 - py]);
    if (state.mirrorX && state.mirrorY) points.push([width - 1 - px, height - 1 - py]);

    for (const [sx, sy] of points) {
      if (sx >= 0 && sx < width && sy >= 0 && sy < height) {
        state.pixelBuffer[sy * width + sx] = encodedVal;
      }
    }
  }

  function applyBrushAt(cx, cy, width, height, encodedVal) {
    const rawSize = parseInt(document.getElementById('brushSize').value, 10) || 1;
    const size = Math.max(1, Math.min(20, rawSize));
    const half = Math.floor(size / 2);
    for (let dy = 0; dy < size; dy++) {
      for (let dx = 0; dx < size; dx++) {
        writePixelWithSymmetry(cx - half + dx, cy - half + dy, width, height, encodedVal);
      }
    }
  }

  function applyBrushStroke(fromPt, toPt, width, height, encodedVal) {
    if (!fromPt || (fromPt.x === toPt.x && fromPt.y === toPt.y)) {
      applyBrushAt(toPt.x, toPt.y, width, height, encodedVal);
      return;
    }
    plotBresenham(fromPt.x, fromPt.y, toPt.x, toPt.y, (px, py) => {
      applyBrushAt(px, py, width, height, encodedVal);
    });
  }

  painterCanvas.addEventListener('mousedown', e => {
    if (e.button === 1 || state.spaceDown) return;
    const { x, y, width, height } = getPainterCoords(e);
    if (x < 0 || x >= width || y < 0 || y >= height) return;

    if (e.button === 2 || state.painterTool === 'picker') {
      const val = state.pixelBuffer[y * width + x];
      if (val >= 0) {
        selectPaintColor(val >> 2, val & 3);
        showToast(`Picked ${formatBlockName(state.paletteConfig[val >> 2].selectedBlock)} (${SHADE_NAMES[val & 3]})`);
      }
      schedulePainterRender();
      return;
    }

    const encoded = state.painterSelectedEntry.colorId * 4 + state.painterSelectedEntry.shade;

    if (state.painterTool === 'fill') {
      pushUndoSnapshot();
      floodFill(x, y, encoded);
      schedulePainterRender();
      renderUsedSwatchesBar();
      return;
    }

    if (state.painterTool === 'line' || state.painterTool === 'rect') {
      isPainting = true;
      shapeStart = { x, y };
      return;
    }

    isPainting = true;
    lastPaintPoint = { x, y };
    pushUndoSnapshot();
    applyBrushAt(x, y, width, height, state.painterTool === 'eraser' ? -1 : encoded);
    schedulePainterRender();
  });

  painterCanvas.addEventListener('mouseleave', () => {
    if (state.painterHover) {
      state.painterHover = null;
      schedulePainterRender();
    }
  });

  painterStage.addEventListener('mouseleave', () => {
    if (state.painterHover) {
      state.painterHover = null;
      schedulePainterRender();
    }
  });

  window.addEventListener('mousemove', e => {
    const target = e.target;
    const isScrub = Boolean(target && target.closest && target.closest('.num-pill'));

    if (isPanningEditor) {
      state.editorPan = { x: e.clientX - panStart.x, y: e.clientY - panStart.y };
      applyEditorTransform();
      updateDynamicCursor(e.clientX, e.clientY, { visible: true, mode: 'pan' });
      return;
    }

    if (state.isPanningPainter) {
      state.painterPan = { x: e.clientX - painterPanStart.x, y: e.clientY - painterPanStart.y };
      schedulePainterRender();
      updateDynamicCursor(e.clientX, e.clientY, { visible: true, mode: 'pan' });
      return;
    }

    if (state.activeScreen === 'painter') {
      const width = state.mapsW * 128;
      const height = state.mapsH * 128;
      const rect = painterCanvas.getBoundingClientRect();
      const rawX = rect.width ? Math.floor(((e.clientX - rect.left) / rect.width) * width) : -1;
      const rawY = rect.height ? Math.floor(((e.clientY - rect.top) / rect.height) * height) : -1;
      const overPainterCanvas = rawX >= 0 && rawX < width && rawY >= 0 && rawY < height;

      if (isPainting && (state.painterTool === 'pencil' || state.painterTool === 'eraser')) {
        const clampedX = Math.max(0, Math.min(width - 1, rawX));
        const clampedY = Math.max(0, Math.min(height - 1, rawY));
        const currentPt = { x: clampedX, y: clampedY };
        const encoded = state.painterSelectedEntry.colorId * 4 + state.painterSelectedEntry.shade;
        applyBrushStroke(lastPaintPoint, currentPt, width, height, state.painterTool === 'eraser' ? -1 : encoded);
        lastPaintPoint = currentPt;
        state.painterHover = { x: clampedX, y: clampedY, width, height };
        schedulePainterRender();
        updateDynamicCursor(e.clientX, e.clientY, {
          visible: true,
          mode: resolvePainterCursorMode()
        });
        return;
      }

      if (overPainterCanvas && !state.spaceDown) {
        state.painterHover = { x: rawX, y: rawY, width, height };
        document.getElementById('painterCursorStatus').innerHTML =
          `<span>Cursor: X=${rawX}, Z=${rawY} (Map [${Math.floor(rawX / 128)},${Math.floor(rawY / 128)}]) • Symmetry: ${state.mirrorX ? 'X ' : ''}${state.mirrorY ? 'Y' : (!state.mirrorX ? 'Off' : '')}</span>`;

        if (isPainting && (state.painterTool === 'line' || state.painterTool === 'rect') && shapeStart) {
          schedulePainterRender({ type: state.painterTool, x0: shapeStart.x, y0: shapeStart.y, x1: rawX, y1: rawY });
        } else {
          schedulePainterRender();
        }

        updateDynamicCursor(e.clientX, e.clientY, {
          visible: true,
          mode: resolvePainterCursorMode()
        });
        return;
      }

      if (state.painterHover) {
        state.painterHover = null;
        schedulePainterRender();
      }
    }

    updateDynamicCursor(e.clientX, e.clientY, {
      visible: true,
      mode: isScrub ? 'scrub' : (state.spaceDown && state.activeScreen === 'painter' ? 'pan' : 'default')
    });
  });

  window.addEventListener('mouseup', e => {
    isPanningEditor = false;
    state.isPanningPainter = false;

    if (isPainting && shapeStart && (state.painterTool === 'line' || state.painterTool === 'rect')) {
      const { x, y, width, height } = getPainterCoords(e);
      if (x >= 0 && x < width && y >= 0 && y < height) {
        pushUndoSnapshot();
        const encoded = state.painterSelectedEntry.colorId * 4 + state.painterSelectedEntry.shade;

        if (state.painterTool === 'line') {
          plotBresenham(shapeStart.x, shapeStart.y, x, y, (px, py) => {
            writePixelWithSymmetry(px, py, width, height, encoded);
          });
        } else if (state.painterTool === 'rect') {
          const minX = Math.min(shapeStart.x, x);
          const maxX = Math.max(shapeStart.x, x);
          const minY = Math.min(shapeStart.y, y);
          const maxY = Math.max(shapeStart.y, y);
          for (let rx = minX; rx <= maxX; rx++) {
            writePixelWithSymmetry(rx, minY, width, height, encoded);
            writePixelWithSymmetry(rx, maxY, width, height, encoded);
          }
          for (let ry = minY; ry <= maxY; ry++) {
            writePixelWithSymmetry(minX, ry, width, height, encoded);
            writePixelWithSymmetry(maxX, ry, width, height, encoded);
          }
        }
        schedulePainterRender();
      }
    }

    shapeStart = null;
    lastPaintPoint = null;
    isPainting = false;
    renderUsedSwatchesBar();
    updateDynamicCursor(e.clientX, e.clientY, {
      pressed: false,
      mode: state.activeScreen === 'painter' && state.painterHover ? resolvePainterCursorMode() : 'default'
    });
  });

  window.addEventListener('keydown', e => {
    if (e.code === 'Space') {
      state.spaceDown = true;
      if (state.activeScreen === 'painter') {
        updateDynamicCursor(state.cursorPos.x, state.cursorPos.y, { mode: 'pan' });
        schedulePainterRender();
      }
    }

    if (state.listeningActionId) {
      e.preventDefault();
      e.stopPropagation();
      if (e.code === 'Escape') {
        state.listeningActionId = null;
        renderKeybindsModalList();
        return;
      }
      const combo = eventToComboString(e);
      if (combo) {
        state.keybinds[state.listeningActionId] = combo;
        state.listeningActionId = null;
        saveKeybinds();
        renderKeybindsModalList();
        refreshAllKeybindBadges();
      }
      return;
    }

    if (e.code === 'Escape') {
      if (document.getElementById('keybindsModal').classList.contains('open')) {
        closeKeybindsModal();
        return;
      }
      if (document.getElementById('savePresetModal').classList.contains('open')) {
        closeSavePresetModal();
        return;
      }
    }

    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
    if (document.getElementById('keybindsModal').classList.contains('open')) return;
    if (document.getElementById('savePresetModal').classList.contains('open')) return;

    if (state.activeScreen === 'painter') {
      const pressedCombo = eventToComboString(e);
      if (!pressedCombo) return;

      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.code === 'KeyZ') {
        e.preventDefault();
        painterRedo();
        return;
      }

      for (const action of KEYBIND_ACTIONS) {
        if (state.keybinds[action.id] === pressedCombo) {
          e.preventDefault();
          executePainterShortcut(action.id);
          if (state.painterHover) {
            updateDynamicCursor(state.cursorPos.x, state.cursorPos.y, { mode: resolvePainterCursorMode() });
            schedulePainterRender();
          }
          break;
        }
      }
    }
  });

  window.addEventListener('keyup', e => {
    if (e.code === 'Space') {
      state.spaceDown = false;
      if (state.activeScreen === 'painter') {
        updateDynamicCursor(state.cursorPos.x, state.cursorPos.y, {
          mode: state.painterHover ? resolvePainterCursorMode() : 'default'
        });
        schedulePainterRender();
      }
    }
  });

  window.addEventListener('resize', () => {
    if (state.editorZoom === 'fit') applyEditorTransform();
  });
}

window.onload = () => {
  document.getElementById('brandBlockIcon').src = getBlockTextureURL('minecraft:grass_block');
  loadCustomPresetsFromStorage();
  refreshPresetDropdownUI();
  initPrecisionSliders();
  refreshAllKeybindBadges();
  setupCanvasInteractions();
  initDynamicCursor();
  onExportOptionChange();
  renderPaletteManager();
  loadSampleArtwork();
};