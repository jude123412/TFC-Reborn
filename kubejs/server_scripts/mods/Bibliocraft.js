TFCEvents.data((event) => {
    // Lamp Arm
    event.itemHeat("bibliocraft:gold_lamp_arm", 1.667, 636, 848);
    event.itemHeat("bibliocraft:iron_lamp_arm", 2.857, 921, 1228);
    event.itemHeat("bibliocraft:rose_gold_lamp_arm", 2.857, 576, 768);
    event.itemHeat("bibliocraft:sterling_silver_lamp_arm", 2.857, 570, 760);
    event.itemHeat("bibliocraft:brass_lamp_arm", 2.857, 558, 744);

    // Lantern Core
    event.itemHeat("bibliocraft:gold_lantern_core", 1.667, 636, 848);
    event.itemHeat("bibliocraft:iron_lantern_core", 2.857, 921, 1228);
    event.itemHeat("bibliocraft:rose_gold_lantern_core", 2.857, 576, 768);
    event.itemHeat("bibliocraft:sterling_silver_lantern_core", 2.857, 570, 760);
    event.itemHeat("bibliocraft:brass_lantern_core", 2.857, 558, 744);

    // Gold Chain
    event.itemHeat("bibliocraft:gold_chain", 1.667 / 2, 636, 848);

    // Gold Lamp
    event.itemHeat("bibliocraft:gold_lantern", 1.667, 636, 848);

    // Gold Soul Lamp
    event.itemHeat("bibliocraft:gold_soul_lantern", 1.667, 636, 848);
});

ServerEvents.recipes((event) => {
    const tfc = event.recipes.tfc;

    // Cookie Jar
    event.remove({ id: "bibliocraft:cookie_jar" });
    event.shaped(Item.of("bibliocraft:cookie_jar"), [" P ", "GRG", "GGG"], {
        P: "minecraft:heavy_weighted_pressure_plate",
        G: "#forge:glass_panes/colorless",
        R: "#forge:dusts/redstone"
    });

    // Gold Lamp
    event.remove({ id: "bibliocraft:gold_lantern" });
    event.shapeless("bibliocraft:gold_lantern", [
        "tfcreborn:metal/unfinished_lamp/gold",
        "minecraft:torch",
        "tfc:lamp_glass"
    ]);
    tfc.heating("bibliocraft:gold_lantern", 1060).resultFluid(Fluid.of("tfc:metal/gold", 100));

    // Gold Soul Lamp
    event.remove({ id: "bibliocraft:gold_soul_lantern" });
    event.shapeless("bibliocraft:gold_soul_lantern", [
        "tfcreborn:metal/unfinished_lamp/gold",
        "minecraft:soul_torch",
        "tfc:lamp_glass"
    ]);
    tfc.heating("bibliocraft:gold_soul_lantern", 1060).resultFluid(Fluid.of("tfc:metal/gold", 100));

    // Printing Table
    event.replaceInput({ id: "bibliocraft:printing_table" }, "minecraft:iron_block", "#forge:double_sheets/iron");

    // Iron Printing Table
    event.replaceInput({ id: "bibliocraft:iron_printing_table" }, "minecraft:iron_block", "#forge:double_sheets/iron");

    // Plumb Line
    event.replaceInput({ id: "bibliocraft:plumb_line" }, "minecraft:string", "#forge:string");

    // Tape Reel
    event.replaceInput({ id: "bibliocraft:tape_reel" }, "minecraft:string", "#forge:string");

    // Gold Chain
    event.remove({ id: "bibliocraft:gold_chain" });
    event.custom({
        type: "tfc:anvil",
        input: {
            tag: "forge:ingots/gold"
        },
        result: {
            item: "bibliocraft:gold_chain",
            count: 16
        },
        tier: 1,
        rules: ["hit_any", "hit_any", "draw_last"],
        apply_forging_bonus: false
    });
    tfc.heating("bibliocraft:gold_chain", 1060).resultFluid(Fluid.of("tfc:metal/gold", 6));

    // Gold Lamp Arm
    event.custom({
        type: "tfc:anvil",
        input: {
            tag: "forge:sheets/gold"
        },
        result: {
            item: "bibliocraft:gold_lamp_arm",
            count: 2
        },
        tier: 1,
        rules: ["hit_third_last", "bend_second_last", "hit_last"],
        apply_forging_bonus: false
    });
    tfc.heating("bibliocraft:gold_lamp_arm", 1060).resultFluid(Fluid.of("tfc:metal/gold", 100));

    // Iron Lamp Arm
    event.custom({
        type: "tfc:anvil",
        input: {
            tag: "forge:sheets/wrought_iron"
        },
        result: {
            item: "bibliocraft:iron_lamp_arm",
            count: 2
        },
        tier: 3,
        rules: ["hit_third_last", "bend_second_last", "hit_last"],
        apply_forging_bonus: false
    });
    tfc.heating("bibliocraft:iron_lamp_arm", 1535).resultFluid(Fluid.of("tfc:metal/wrought_iron", 100));

    // Rose Gold Lamp Arm
    event.custom({
        type: "tfc:anvil",
        input: {
            tag: "forge:sheets/rose_gold"
        },
        result: {
            item: "bibliocraft:rose_gold_lamp_arm",
            count: 2
        },
        tier: 1,
        rules: ["hit_third_last", "bend_second_last", "hit_last"],
        apply_forging_bonus: false
    });
    tfc.heating("bibliocraft:rose_gold_lamp_arm", 960).resultFluid(Fluid.of("tfc:metal/rose_gold", 100));

    // Sterling Silver Lamp Arm
    event.custom({
        type: "tfc:anvil",
        input: {
            tag: "forge:sheets/sterling_silver"
        },
        result: {
            item: "bibliocraft:sterling_silver_lamp_arm",
            count: 2
        },
        tier: 1,
        rules: ["hit_third_last", "bend_second_last", "hit_last"],
        apply_forging_bonus: false
    });
    tfc.heating("bibliocraft:sterling_silver_lamp_arm", 950).resultFluid(Fluid.of("tfc:metal/sterling_silver", 100));

    // Brass Lamp Arm
    event.custom({
        type: "tfc:anvil",
        input: {
            tag: "forge:sheets/brass"
        },
        result: {
            item: "bibliocraft:brass_lamp_arm",
            count: 2
        },
        tier: 1,
        rules: ["hit_third_last", "bend_second_last", "hit_last"],
        apply_forging_bonus: false
    });
    tfc.heating("bibliocraft:brass_lamp_arm", 930).resultFluid(Fluid.of("tfc:metal/brass", 100));

    // Gold Lantern Core
    event.custom({
        type: "tfc:anvil",
        input: {
            tag: "forge:sheets/gold"
        },
        result: {
            item: "bibliocraft:gold_lantern_core",
            count: 2
        },
        tier: 1,
        rules: ["hit_third_last", "punch_second_last", "hit_last"],
        apply_forging_bonus: false
    });
    tfc.heating("bibliocraft:gold_lantern_core", 1060).resultFluid(Fluid.of("tfc:metal/gold", 100));

    // Iron Lantern Core
    event.custom({
        type: "tfc:anvil",
        input: {
            tag: "forge:sheets/wrought_iron"
        },
        result: {
            item: "bibliocraft:iron_lantern_core",
            count: 2
        },
        tier: 3,
        rules: ["hit_third_last", "punch_second_last", "hit_last"],
        apply_forging_bonus: false
    });
    tfc.heating("bibliocraft:iron_lantern_core", 1535).resultFluid(Fluid.of("tfc:metal/wrought_iron", 100));

    // Rose Gold Lantern Core
    event.custom({
        type: "tfc:anvil",
        input: {
            tag: "forge:sheets/rose_gold"
        },
        result: {
            item: "bibliocraft:rose_gold_lantern_core",
            count: 2
        },
        tier: 1,
        rules: ["hit_third_last", "punch_second_last", "hit_last"],
        apply_forging_bonus: false
    });
    tfc.heating("bibliocraft:rose_gold_lantern_core", 960).resultFluid(Fluid.of("tfc:metal/rose_gold", 100));

    // Sterling Silver Lantern Core
    event.custom({
        type: "tfc:anvil",
        input: {
            tag: "forge:sheets/sterling_silver"
        },
        result: {
            item: "bibliocraft:sterling_silver_lantern_core",
            count: 2
        },
        tier: 1,
        rules: ["hit_third_last", "punch_second_last", "hit_last"],
        apply_forging_bonus: false
    });
    tfc.heating("bibliocraft:sterling_silver_lantern_core", 950).resultFluid(
        Fluid.of("tfc:metal/sterling_silver", 100)
    );

    // Brass Lantern Core
    event.custom({
        type: "tfc:anvil",
        input: {
            tag: "forge:sheets/brass"
        },
        result: {
            item: "bibliocraft:brass_lantern_core",
            count: 2
        },
        tier: 1,
        rules: ["hit_third_last", "punch_second_last", "hit_last"],
        apply_forging_bonus: false
    });
    tfc.heating("bibliocraft:brass_lantern_core", 930).resultFluid(Fluid.of("tfc:metal/brass", 100));
});
