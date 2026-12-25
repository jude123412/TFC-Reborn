// These need to be run before other recipes
ServerEvents.tags("item", (event) => {
    // Add glue to slimeballs tag
    event.add("forge:slimeballs", "tfc:glue");

    // Fix TFC Coke tags
    event.add("forge:dusts/coke", "tfc:powder/coke");
    event.add("forge:dusts/coal_coke", "tfc:powder/coke");
    event.remove("forge:dusts/coal_coke", "tfc:powder/graphite");
    event.remove("minecraft:forgedusts/coke", "tfc:powder/coke");

    // Amethyst Dust
    event.add("forge:dusts/amethyst", "tfc:powder/amethyst");

    // Diamond Dust
    event.add("forge:dusts/diamond", "tfc:powder/diamond");

    // Emerald Dust
    event.add("forge:dusts/emerald", "tfc:powder/emerald");

    // Lapis Lazuli Dust
    event.add("forge:dusts/lapis", "tfc:powder/lapis_lazuli");

    // Opal Dust
    event.add("forge:dusts/opal", "tfc:powder/opal");

    // Pyrite Dust
    event.add("forge:dusts/pyrite", "tfc:powder/pyrite");

    // Ruby Dust
    event.add("forge:dusts/ruby", "tfc:powder/ruby");

    // Sapphire Dust
    event.add("forge:dusts/sapphire", "tfc:powder/sapphire");

    // Topaz Dust
    event.add("forge:dusts/topaz", "tfc:powder/topaz");

    // Kaolinite Dust
    event.add("forge:dusts/kaolinite", "tfc:powder/kaolinite");

    // Bauxite Dust
    event.add("forge:dusts/bauxite", "tfc_ie_addon:powder/bauxite");

    // Alumina sources
    event.add("tfc:fireclay/alumina", "#forge:dusts/kaolinite");
    event.add("tfc:fireclay/alumina", "#forge:dusts/bauxite");
    event.add("tfc:fireclay/alumina", "#forge:dusts/sapphire");
    event.add("tfc:fireclay/alumina", "#forge:dusts/ruby");
    event.add("tfc:fireclay/alumina", "#forge:dusts/topaz");

    // Coal Gems
    event.add("forge:gems/coal", "tfc:ore/bituminous_coal");
    event.add("forge:gems/coal", "minecraft:coal");
    event.add("forge:gems/coal", "tfc:ore/lignite");

    // Amethyst Gems
    event.add("forge:gems/amethyst", "tfc:gem/amethyst");

    // Carbon sources
    event.add("tfc:fireclay/carbon", "#forge:dusts/graphite");
    event.add("tfc:fireclay/carbon", "#forge:dusts/coal_coke");

    // Sawdust
    event.add("forge:sawdust", "#forge:bark_powder");

    // Syvite Dust
    event.add("forge:dusts/sylvite", "tfc:powder/sylvite");

    // Salt
    event.add("forge:dusts/salt", "tfc:powder/salt");

    // Lime
    event.add("forge:dusts/lime", "tfc:powder/lime");

    // Ash
    event.add("forge:dusts/ash", "tfc:powder/wood_ash");
    event.add("forge:dusts/ash", "tfc:powder/soda_ash");

    // Berries
    event.add("tfc:foods/berries", "tfc:food/blackberry");
    event.add("tfc:foods/berries", "tfc:food/blueberry");
    event.add("tfc:foods/berries", "tfc:food/bunchberry");
    event.add("tfc:foods/berries", "tfc:food/cloudberry");
    event.add("tfc:foods/berries", "tfc:food/cranberry");
    event.add("tfc:foods/berries", "tfc:food/elderberry");
    event.add("tfc:foods/berries", "tfc:food/gooseberry");
    event.add("tfc:foods/berries", "tfc:food/raspberry");
    event.add("tfc:foods/berries", "tfc:food/snowberry");
    event.add("tfc:foods/berries", "tfc:food/strawberry");
    event.add("tfc:foods/berries", "tfc:food/wintergreen_berry");

    // Cereals
    event.add("tfc:foods/cereals", "tfc:food/barley");
    event.add("tfc:foods/cereals", "tfc:food/maize");
    event.add("tfc:foods/cereals", "tfc:food/oat");
    event.add("tfc:foods/cereals", "tfc:food/rye");
    event.add("tfc:foods/cereals", "tfc:food/rice");
    event.add("tfc:foods/cereals", "tfc:food/wheat");

    // Low Quality Cloth
    event.add("tfc:low_quality_cloth", "tfc:burlap_cloth");
    event.add("tfc:low_quality_cloth", "immersiveengineering:hemp_fabric");

    // Usable on Tool Rack
    event.add("tfc:usable_on_tool_rack", "immersiveengineering:hammer");
    event.add("tfc:usable_on_tool_rack", "immersiveengineering:wirecutter");
    event.add("tfc:usable_on_tool_rack", "immersiveengineering:screwdriver");
    event.add("tfc:usable_on_tool_rack", "immersiveengineering:voltmeter");
    event.add("tfc:usable_on_tool_rack", "immersiveengineering:drill");
    event.add("tfc:usable_on_tool_rack", "immersiveengineering:buzzsaw");
    event.add("tfc:usable_on_tool_rack", "immersiveengineering:revolver");
    event.add("tfc:usable_on_tool_rack", "immersiveengineering:chemthrower");
    event.add("tfc:usable_on_tool_rack", "immersiveengineering:railgun");
    event.add("tfc:usable_on_tool_rack", "artisanal:metal/flint_and/black_steel");
    event.add("tfc:usable_on_tool_rack", "artisanal:metal/flint_and/blue_steel");
    event.add("tfc:usable_on_tool_rack", "artisanal:metal/flint_and/red_steel");
    event.add("tfc:usable_on_tool_rack", "create:wrench");
    event.add("tfc:usable_on_tool_rack", "create:potato_cannon");
    event.add("tfc:usable_on_tool_rack", "create:extendo_grip");
    event.add("tfc:usable_on_tool_rack", "create:wand_of_symmetry");
    event.add("tfc:usable_on_tool_rack", "create:handheld_worldshaper");
    event.add("tfc:usable_on_tool_rack", "framedblocks:framed_hammer");
    event.add("tfc:usable_on_tool_rack", "framedblocks:framed_wrench");
    event.add("tfc:usable_on_tool_rack", "framedblocks:framed_key");
    event.add("tfc:usable_on_tool_rack", "framedblocks:framed_screwdriver");
    event.add("tfc:usable_on_tool_rack", "artisanal:stone/flint_and/pyrite");
    event.add("tfc:usable_on_tool_rack", "artisanal:stone/flint_and/cut_pyrite");
    event.add("tfc:usable_on_tool_rack", "#artisanal:magnifying_glasses");
    event.add("tfc:usable_on_tool_rack", "#artisanal:can_openers");
    event.add("tfc:usable_on_tool_rack", "bhc:blade_of_vitality");
    event.add("tfc:usable_on_tool_rack", "immersivetechnology:formation_tool");
    event.add("tfc:usable_on_tool_rack", "chiselsandbits:chisel_stone");
    event.add("tfc:usable_on_tool_rack", "chiselsandbits:chisel_iron");
    event.add("tfc:usable_on_tool_rack", "chiselsandbits:chisel_gold");
    event.add("tfc:usable_on_tool_rack", "chiselsandbits:chisel_diamond");
    event.add("tfc:usable_on_tool_rack", "chiselsandbits:chisel_netherite");
    event.add("tfc:usable_on_tool_rack", "chiselsandbits:measuring_tape");
    event.add("tfc:usable_on_tool_rack", "rosia:prospecting_kit");
    event.add("tfc:usable_on_tool_rack", "createoreexcavation:vein_finder");
    event.add("tfc:usable_on_tool_rack", "railcraft:iron_spike_maul");
    event.add("tfc:usable_on_tool_rack", "railcraft:steel_spike_maul");
    event.add("tfc:usable_on_tool_rack", "railcraft:diamond_spike_maul");
    event.add("tfc:usable_on_tool_rack", "railcraft:iron_crowbar");
    event.add("tfc:usable_on_tool_rack", "railcraft:steel_crowbar");
    event.add("tfc:usable_on_tool_rack", "railcraft:diamond_crowbar");
    event.add("tfc:usable_on_tool_rack", "railcraft:seasons_crowbar");
    event.add("tfc:usable_on_tool_rack", "railcraft:whistle_tuner");
    event.add("tfc:usable_on_tool_rack", "railcraft:signal_tuner");
    event.add("tfc:usable_on_tool_rack", "railcraft:signal_block_surveyor");
    event.add("tfc:usable_on_tool_rack", "mekanism:flamethrower");
    event.add("tfc:usable_on_tool_rack", "mekanism:electric_bow");
    event.add("tfc:usable_on_tool_rack", "mekanism:atomic_disassembler");
    event.add("tfc:usable_on_tool_rack", "mekanism:meka_tool");
    event.add("tfc:usable_on_tool_rack", "mekanism:configurator");
    event.add("tfc:usable_on_tool_rack", "minecraft:trident");
    event.add("tfc:usable_on_tool_rack", "#create:sandpaper");

    // TFC Moss
    event.add("tfc:moss", "tfc:plant/moss");
    event.add("tfc:moss", "tfc:plant/spanish_moss");

    // TFC Grass
    event.add("tfc:plants/grass", "firmalife:plant/butterfly_grass");
    event.add("tfc:plants/grass", "tfc:groundcover/dead_grass");
    event.add("tfc:plants/grass", "tfc:plant/pampas_grass");
    event.add("tfc:plants/grass", "tfc:plant/beachgrass");
    event.add("tfc:plants/grass", "tfc:plant/bluegrass");
    event.add("tfc:plants/grass", "tfc:plant/bromegrass");
    event.add("tfc:plants/grass", "tfc:plant/fountain_grass");
    event.add("tfc:plants/grass", "tfc:plant/manatee_grass");
    event.add("tfc:plants/grass", "tfc:plant/orchard_grass");
    event.add("tfc:plants/grass", "tfc:plant/ryegrass");
    event.add("tfc:plants/grass", "tfc:plant/scutch_grass");
    event.add("tfc:plants/grass", "tfc:plant/star_grass");
    event.add("tfc:plants/grass", "tfc:plant/timothy_grass");
    event.add("tfc:plants/grass", "tfc:plant/raddia_grass");
    event.add("tfc:plants/grass", "tfc:plant/cordgrass");
    event.add("tfc:plants/grass", "tfc:plant/eel_grass");
    event.add("tfc:plants/grass", "tfc:plant/switchgrass");
    event.add("tfc:plants/grass", "tfc:plant/tall_fescue_grass");
    event.add("tfc:plants/grass", "tfc:plant/turtle_grass");

    // TFC Vines
    event.add("tfc:plants/vine", "minecraft:weeping_vines");
    event.add("tfc:plants/vine", "minecraft:twisting_vines");
    event.add("tfc:plants/vine", "minecraft:vine");
    event.add("tfc:plants/vine", "tfc:plant/hanging_vines");
    event.add("tfc:plants/vine", "tfc:plant/jungle_vines");

    // TFC Kelp
    event.add("tfc:plants/kelp", "minecraft:kelp");
    event.add("tfc:plants/kelp", "tfc:plant/winged_kelp");
    event.add("tfc:plants/kelp", "tfc:plant/leafy_kelp");
    event.add("tfc:plants/kelp", "tfc:plant/giant_kelp_flower");

    // Tfcreborn Knapping
    event.add("tfcreborn:knapping/quartz", "#forge:gems/quartz");
    event.add("tfcreborn:knapping/lapis", "#forge:gems/lapis");
    event.add("tfcreborn:knapping/lapis", "tfc:ore/lapis_lazuli");

    // TFC Any Knapping
    event.add("tfc:any_knapping", "#forge:gems/quartz");
    event.add("tfc:any_knapping", "#forge:gems/lapis");
    event.add("tfc:any_knapping", "#tfc:lumber");
    event.add("tfc:any_knapping", "tfc:ore/lapis_lazuli");

    // TFC Rock Knapping
    event.add("tfc:rock_knapping", "#forge:gems/quartz");
    event.add("tfc:rock_knapping", "#forge:gems/lapis");
    event.add("tfc:rock_knapping", "tfc:ore/lapis_lazuli");

    // TFC Wood Knapping
    event.add("tfc:wood_knapping", "#tfc:lumber");

    // TFC Makes White Dye
    event.add("tfc:makes_white_dye", "#botania:petals/white");

    // TFC Makes Light Gray Dye
    event.add("tfc:makes_light_gray_dye", "#botania:petals/light_gray");

    // TFC Makes Gray Dye
    event.add("tfc:makes_gray_dye", "#botania:petals/gray");

    // TFC Makes Black Dye
    event.add("tfc:makes_black_dye", "#botania:petals/black");
    event.add("tfc:makes_black_dye", "minecraft:wither_rose");

    // TFC Makes Brown Dye
    event.add("tfc:makes_brown_dye", "#botania:petals/brown");

    // TFC Makes Red Dye
    event.add("tfc:makes_red_dye", "#botania:petals/red");

    // TFC Makes Orange Dye
    event.add("tfc:makes_orange_dye", "#botania:petals/orange");

    // TFC Makes Yellow Dye
    event.add("tfc:makes_yellow_dye", "#botania:petals/yellow");

    // TFC Makes Lime Dye
    event.add("tfc:makes_lime_dye", "#botania:petals/lime");
    event.add("tfc:makes_lime_dye", "tfc:sea_pickle");

    // TFC Makes Green Dye
    event.add("tfc:makes_green_dye", "#botania:petals/green");
    event.add("tfc:makes_green_dye", "tfc:plant/king_fern");
    event.add("tfc:makes_green_dye", "tfc:plant/lady_fern");
    event.add("tfc:makes_green_dye", "tfc:plant/licorice_fern");
    event.add("tfc:makes_green_dye", "tfc:plant/ostrich_fern");
    event.add("tfc:makes_green_dye", "tfc:plant/sword_fern");
    event.add("tfc:makes_green_dye", "tfc:plant/tree_fern");

    // TFC Makes Cyan Dye
    event.add("tfc:makes_cyan_dye", "#botania:petals/cyan");

    // TFC Makes Light Blue Dye
    event.add("tfc:makes_light_blue_dye", "#botania:petals/light_blue");

    // TFC Makes Blue Dye
    event.add("tfc:makes_blue_dye", "#botania:petals/blue");

    // TFC Makes Purple Dye
    event.add("tfc:makes_purple_dye", "#botania:petals/purple");

    // TFC Makes Magenta Dye
    event.add("tfc:makes_magenta_dye", "#botania:petals/magenta");

    // TFC Makes Pink Dye
    event.add("tfc:makes_pink_dye", "#botania:petals/pink");

    // TFC Axes that Log
    event.add("tfc:axes_that_log", "minecraft:netherite_axe");
    event.add("tfc:axes_that_log", "minecraft:diamond_axe");
    event.add("tfc:axes_that_log", "botania:manasteel_axe");
    event.add("tfc:axes_that_log", "botania:elementium_axe");
    event.add("tfc:axes_that_log", "mekanismtools:lapis_lazuli_axe");
    event.add("tfc:axes_that_log", "mekanismtools:osmium_axe");
    event.add("tfc:axes_that_log", "mekanismtools:refined_glowstone_axe");
    event.add("tfc:axes_that_log", "mekanismtools:refined_obsidian_axe");
    event.add("tfc:axes_that_log", "avaritia:blaze_axe");
    event.add("tfc:axes_that_log", "avaritia:crystal_axe");

    // TFC Stuffed Potato Ingredients
    event.add("tfc:foods/stuffed_potato_ingredients", "#tfc:foods/dairy");
    event.add("tfc:foods/stuffed_potato_ingredients", "#tfc:foods/fruits");
    event.add("tfc:foods/stuffed_potato_ingredients", "#firmalife:foods/cooked_meats_and_substitutes");

    // TFC Disabled Monster Held Items
    event.add("tfc:disabled_monster_held_items", "twilightforest:gold_minotaur_axe");
    event.add("tfc:disabled_monster_held_items", "twilightforest:diamond_minotaur_axe");
    event.add("tfc:disabled_monster_held_items", "minecraft:golden_axe");
    event.add("tfc:disabled_monster_held_items", "minecraft:iron_axe");
    event.add("tfc:disabled_monster_held_items", "minecraft:diamond_axe");
    event.add("tfc:disabled_monster_held_items", "minecraft:netherite_axe");

    // TFC Mob Mainhand Weapons
    event.add("tfc:mob_mainhand_weapons", "tfc:metal/axe/copper");
    event.add("tfc:mob_mainhand_weapons", "tfc:metal/axe/bronze");
    event.add("tfc:mob_mainhand_weapons", "tfc:metal/axe/bismuth_bronze");
    event.add("tfc:mob_mainhand_weapons", "tfc:metal/axe/black_bronze");
    event.add("tfc:mob_mainhand_weapons", "tfc:metal/axe/wrought_iron");

    // Minecreaft Iron
    event.remove("forge:ingots/cast_iron", "minecraft:iron_ingot");
    event.add("forge:ingots/wrought_iron", "minecraft:iron_ingot");

    // Minecraft Colored Candles
    event.add("minecraft:colored_candles", "minecraft:white_candle");
    event.add("minecraft:colored_candles", "minecraft:light_gray_candle");
    event.add("minecraft:colored_candles", "minecraft:gray_candle");
    event.add("minecraft:colored_candles", "minecraft:black_candle");
    event.add("minecraft:colored_candles", "minecraft:brown_candle");
    event.add("minecraft:colored_candles", "minecraft:red_candle");
    event.add("minecraft:colored_candles", "minecraft:orange_candle");
    event.add("minecraft:colored_candles", "minecraft:yellow_candle");
    event.add("minecraft:colored_candles", "minecraft:lime_candle");
    event.add("minecraft:colored_candles", "minecraft:green_candle");
    event.add("minecraft:colored_candles", "minecraft:cyan_candle");
    event.add("minecraft:colored_candles", "minecraft:light_blue_candle");
    event.add("minecraft:colored_candles", "minecraft:blue_candle");
    event.add("minecraft:colored_candles", "minecraft:purple_candle");
    event.add("minecraft:colored_candles", "minecraft:magenta_candle");
    event.add("minecraft:colored_candles", "minecraft:pink_candle");
    event.add("minecraft:colored_candles", "forestry:refractory_candle");
    event.add("minecraft:colored_candles", "forestry:rainbow_candle");

    // Iron Tags
    event.add("forge:ingots/iron", "#forge:ingots/wrought_iron");
    event.add("forge:rods/iron", "#forge:rods/wrought_iron");
    event.add("forge:gears/iron", "#forge:gears/wrought_iron");
    event.add("forge:dusts/iron", "#forge:dusts/wrought_iron");
    event.add("forge:plates/iron", "#forge:plates/wrought_iron");
    event.add("forge:wires/iron", "#forge:wires/wrought_iron");
    event.add("forge:sheets/iron", "#forge:sheets/wrought_iron");
    event.add("forge:storage_blocks/wrought_iron", "#forge:storage_blocks/iron");

    // Create Crafts & Additions Plants
    event.add("createaddition:plants", "#tfc:plants");

    // Straw
    event.add("forge:straw", "beneath:crimson_straw");
    event.add("forge:straw", "beneath:warped_straw");
    event.add("forge:straw", "tfc:straw");

    // BSA Weak Bindings
    event.add("bsa:bindings/weak", "beneath:crimson_straw");
    event.add("bsa:bindings/weak", "beneath:warped_straw");

    // Any Bronze Ingots
    event.add("forge:ingots/any_bronze", "tfc:metal/ingot/bismuth_bronze");
    event.add("forge:ingots/any_bronze", "tfc:metal/ingot/black_bronze");
    event.add("forge:ingots/any_bronze", "tfc:metal/ingot/bronze");

    // Any RF Motor
    event.add("forge:motor_rf", "rosia:motor");
    event.add("forge:motor_rf", "railcraft:charge_motor");

    // Mossy Cobblestone
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/granite");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/diorite");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/gabbro");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/shale");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/claystone");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/limestone");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/conglomerate");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/dolomite");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/chert");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/chalk");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/rhyolite");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/basalt");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/andesite");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/dacite");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/quartzite");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/slate");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/phyllite");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/schist");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/gneiss");
    event.add("forge:cobblestone/mossy", "tfc:rock/mossy_cobble/marble");

    // Blasting Aggregate
    event.add("tfc:blasting_aggregate", "tfc:rock/loose/quartzite");
    event.add("tfc:blasting_aggregate", "tfc:rock/mossy_loose/quartzite");
    event.add("tfc:blasting_aggregate", "tfc:rock/loose/gneiss");
    event.add("tfc:blasting_aggregate", "tfc:rock/mossy_loose/gneiss");
    event.add("tfc:blasting_aggregate", "tfc:rock/loose/basalt");
    event.add("tfc:blasting_aggregate", "tfc:rock/mossy_loose/basalt");
    event.add("tfc:blasting_aggregate", "tfc:rock/loose/gabbro");
    event.add("tfc:blasting_aggregate", "tfc:rock/mossy_loose/gabbro");

    // Blast Furnace Fuel
    event.add("tfc:blast_furnace_fuel", "#forge:coal_coke");

    // Forestry Mining Backpack
    event.add("forestry:backpack/allow/miner", "#tfc:small_ore_pieces");
    event.add("forestry:backpack/allow/miner", "#tfc:ore_pieces");

    // Forestry Digging Backpack
    event.add("forestry:backpack/allow/digger", new RegExp(/tfc:rock\/(mossy_)?loose\/.*/));
    event.add("forestry:backpack/allow/digger", new RegExp(/tfcreborn:sandstone\/loose\/.*/));
    event.add("forestry:backpack/allow/digger", "beneath:crackrack_rock");
    event.add("forestry:backpack/allow/digger", "beneath:nether_pebble");

    // Forestry Foresting Backpack
    event.add("forestry:backpack/allow/forester", "#tfc:foods/fruits");
    event.add("forestry:backpack/allow/forester", "#tfc:foods/cereals");
    event.add("forestry:backpack/allow/forester", "#tfc:foods/vegetables");
    event.add("forestry:backpack/allow/forester", "tfc:pumpkin");
    event.add("forestry:backpack/allow/forester", "tfc:melon");

    // Forestry Hunting Backpack
    event.add("forestry:backpack/allow/hunter", "#tfc:foods/meats");

    // Forestry Comb
    event.add("forestry:combs", new RegExp(/mobees:bee_comb.*/));

    // Forestry Big Colored Candles
    event.add("forestry:big_colored_candles", "forestry:big_candle_white");
    event.add("forestry:big_colored_candles", "forestry:big_candle_light_gray");
    event.add("forestry:big_colored_candles", "forestry:big_candle_gray");
    event.add("forestry:big_colored_candles", "forestry:big_candle_black");
    event.add("forestry:big_colored_candles", "forestry:big_candle_brown");
    event.add("forestry:big_colored_candles", "forestry:big_candle_red");
    event.add("forestry:big_colored_candles", "forestry:big_candle_orange");
    event.add("forestry:big_colored_candles", "forestry:big_candle_yellow");
    event.add("forestry:big_colored_candles", "forestry:big_candle_lime");
    event.add("forestry:big_colored_candles", "forestry:big_candle_green");
    event.add("forestry:big_colored_candles", "forestry:big_candle_cyan");
    event.add("forestry:big_colored_candles", "forestry:big_candle_light_blue");
    event.add("forestry:big_colored_candles", "forestry:big_candle_blue");
    event.add("forestry:big_colored_candles", "forestry:big_candle_purple");
    event.add("forestry:big_colored_candles", "forestry:big_candle_magenta");
    event.add("forestry:big_colored_candles", "forestry:big_candle_pink");
    event.add("forestry:big_colored_candles", "forestry:big_candle_refractory");
    event.add("forestry:big_colored_candles", "forestry:big_candle_rainbow");

    // Forestry Jumbo Candles
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_white");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_light_gray");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_gray");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_black");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_brown");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_red");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_orange");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_yellow");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_lime");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_green");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_cyan");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_light_blue");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_blue");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_purple");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_magenta");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_pink");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_refractory");
    event.add("forestry:jumbo_colored_candles", "forestry:jumbo_candle_rainbow");

    // Remove these to stop them showing up
    // in railcraft loot tables
    event.removeAll("railcraft:ingot_chest_loot");
    event.removeAll("railcraft:plate_chest_loot");
    event.removeAll("railcraft:gear_chest_loot");

    // Railcraft Cut Firestone
    event.add("railcraft:cut_firestone", "railcraft:cracked_firestone");
    event.add("railcraft:cut_firestone", "railcraft:cut_firestone");
});

ServerEvents.tags("fluid", (event) => {
    const red_steel_bucket = [
        "railcraft:creosote",
        "immersiveengineering:creosote",
        "createdieselgenerators:biodiesel",
        "createdieselgenerators:diesel",
        "createdieselgenerators:crude_oil",
        "createdieselgenerators:gasoline",
        "createdieselgenerators:plant_oil",
        "createdieselgenerators:ethanol",
        "buildcraftenergy:oil",
        "buildcraftenergy:spout_oil",
        "necromancy:blood"
    ];

    for (const fluid of red_steel_bucket) {
        event.add("tfc:usable_in_wooden_bucket", fluid);
        event.add("tfc:usable_in_red_steel_bucket", fluid);
        event.add("tfc:usable_in_blue_steel_bucket", fluid);
        event.add("tfc:usable_in_jug", fluid);
        event.add("tfc:usable_in_barrel", fluid);
    }

    // Crude Oil
    event.add("forge:crude_oil", "buildcraftenergy:oil");
    event.add("forge:crude_oil", "buildcraftenergy:spout_oil");
    event.add("forge:crude_oil", "artisanal:sour_crude_oil");

    // Oil
    event.add("forge:oil", "createdieselgenerators:crude_oil");
    event.add("forge:oil", "immersivepetroleum:crudeoil");
    event.add("forge:oil", "artisanal:sour_crude_oil");

    // Kerosene
    event.add("forge:kerosene", "artisanal:kerosene");

    // Sulfuric Acid
    event.add("forge:sulfuric_acid", "artisanal:sulfuric_acid");

    // Artisanal Acids
    event.add("artisanal:acids", "immersiveengineering:redstone_acid");
    event.add("artisanal:acids", "mekanism:hydrofluoric_acid");
    event.add("artisanal:acids", "mekanism:sulfuric_acid");
    event.add("artisanal:acids", "vintage:sulfuric_acid");

    // Ethanol
    event.add("forge:ethanol", "forestry:bio_ethanol");

    // Plant Oil
    event.add("forge:plantoil", "forestry:seed_oil");
});

ServerEvents.tags("block", (event) => {
    // Minecraft Dirt
    event.add("minecraft:dirt", "#tfc:grass");

    // Mobees Alpine Hive Grounds
    event.add("mobees:hive_grounds/alpine", "minecraft:snow");

    // Mobees Rocky Hive Grounds
    event.add("mobees:hive_grounds/rocky", "#tfc:rock/raw");
    event.add("mobees:hive_grounds/rocky", "#tfc:dirt");
    event.add("mobees:hive_grounds/rocky_cave_replaceable", "#tfc:rock/raw");
    event.add("mobees:hive_grounds/rocky_cave_replaceable", "#tfc:dirt");
});

ServerEvents.tags("entity_type", (event) => {
    // TFC Vanilla Monsters
    event.add("tfc:vanilla_monsters", "necromancy:isaac");
    event.add("tfc:vanilla_monsters", "necromancy:night_crawler");

    // TFC Reborn Surface Monsters
    event.add("tfcreborn:surface_monsters", "twilightforest:giant_miner");
    event.add("tfcreborn:surface_monsters", "twilightforest:hedge_spider");
    event.add("tfcreborn:surface_monsters", "twilightforest:helmet_crab");
    event.add("tfcreborn:surface_monsters", "twilightforest:kobold");
    event.add("tfcreborn:surface_monsters", "twilightforest:lower_goblin_knight");
    event.add("tfcreborn:surface_monsters", "twilightforest:minotaur");
    event.add("tfcreborn:surface_monsters", "twilightforest:mosquito_swarm");
    event.add("tfcreborn:surface_monsters", "twilightforest:redcap");
    event.add("tfcreborn:surface_monsters", "twilightforest:hedge_spider");
    event.add("tfcreborn:surface_monsters", "twilightforest:troll");
});
