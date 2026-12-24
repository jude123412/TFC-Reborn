ServerEvents.recipes((event) => {
    // Honey Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_honey",
        [
            {
                item: "forestry:beeswax",
                chance: 1.0
            },
            {
                item: "forestry:honey_drop",
                chance: 0.9
            }
        ],
        ["forestry:centrifuge/honey_comb"]
    );

    // Cocoa Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_cocoa",
        [
            {
                item: "forestry:beeswax",
                chance: 1.0
            },
            {
                item: "firmalife:food/cocoa_beans",
                chance: 0.5
            }
        ],
        ["forestry:centrifuge/cocoa_comb"]
    );

    // Simmering Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_simmering",
        [
            {
                item: "forestry:refractory_wax",
                chance: 1.0
            },
            {
                item: "forestry:magmatic_drop",
                chance: 0.7
            }
        ],
        ["forestry:centrifuge/simmering_comb"]
    );

    // Stringy Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_stringy",
        [
            {
                item: "forestry:propolis_normal",
                chance: 1.0
            },
            {
                item: "forestry:magmatic_drop",
                chance: 0.4
            }
        ],
        ["forestry:centrifuge/stringy_comb"]
    );

    // Frozen Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_frozen",
        [
            {
                item: "forestry:beeswax",
                chance: 0.8
            },
            {
                item: "forestry:magmatic_drop",
                chance: 0.7
            },
            {
                item: "minecraft:snowball",
                chance: 0.4
            },
            {
                item: "forestry:pollen_cluster_crystalline",
                chance: 0.2
            }
        ],
        ["forestry:centrifuge/frozen_comb"]
    );

    // Dripping Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_dripping",
        [
            {
                item: "forestry:honeydew",
                chance: 1.0
            },
            {
                item: "forestry:honey_drop",
                chance: 0.4
            }
        ],
        ["forestry:centrifuge/dripping_comb"]
    );

    // Silky Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_silky",
        [
            {
                item: "forestry:honey_drop",
                chance: 1.0
            },
            {
                item: "forestry:propolis_silky",
                chance: 0.8
            }
        ],
        ["forestry:centrifuge/silky_comb"]
    );

    // Parched Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_parched",
        [
            {
                item: "forestry:beeswax",
                chance: 1.0
            },
            {
                item: "forestry:honey_drop",
                chance: 0.9
            }
        ],
        ["forestry:centrifuge/parched_comb"]
    );

    // Mysterious Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_mysterious",
        [
            {
                item: "forestry:propolis_pulsating",
                chance: 1.0
            },
            {
                item: "forestry:honey_drop",
                chance: 0.4
            }
        ],
        ["forestry:centrifuge/mysterious_comb"]
    );

    // Powdery Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_powdery",
        [
            {
                item: "minecraft:gunpowder",
                chance: 0.9
            },
            {
                item: "tfcreborn:powder/nitrated_blasting_mixture",
                chance: 0.4
            },
            {
                item: "forestry:honey_drop",
                chance: 0.2
            },
            {
                item: "forestry:beeswax",
                chance: 0.2
            }
        ],
        ["forestry:centrifuge/powdery_comb"]
    );

    // Wheaten Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_wheaten",
        [
            {
                item: "tfc:food/wheat_grain",
                chance: 1.0
            },
            {
                item: "forestry:honey_drop",
                chance: 0.2
            },
            {
                item: "forestry:beeswax",
                chance: 0.2
            }
        ],
        ["forestry:centrifuge/wheaten_comb"]
    );

    // Mossy Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_mossy",
        [
            {
                item: "forestry:beeswax",
                chance: 1.0
            },
            {
                item: "forestry:honey_drop",
                chance: 0.7
            },
            {
                item: "tfc:plant/moss",
                chance: 0.3
            }
        ],
        ["forestry:centrifuge/mossy_comb"]
    );

    // Mellow Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_mellow",
        [
            {
                item: "forestry:honeydew",
                chance: 0.3
            },
            {
                item: "minecraft:quartz",
                chance: 0.3
            },
            {
                item: "forestry:beeswax",
                chance: 0.2
            }
        ],
        ["forestry:centrifuge/mellow_comb"]
    );

    // Kaolin Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_kaolin",
        [
            {
                item: "minecraft:clay_ball",
                chance: 1.0
            },
            {
                item: "tfc:fire_clay",
                chance: 0.2
            },
            {
                item: "forestry:honey_drop",
                chance: 0.1
            }
        ],
        ["forestry:centrifuge/kaolin_comb"]
    );

    // Vintage Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_vintage",
        [
            {
                item: "forestry:beeswax",
                chance: 1.0
            },
            {
                item: "forestry:honeydew",
                chance: 0.9
            },
            {
                item: "forestry:amber",
                chance: 0.5
            }
        ],
        ["forestry:centrifuge/vintage_comb"]
    );

    // Sculken Comb
    global.simpeCentrifugeRecipe(
        event,
        "forestry:bee_comb_sculken",
        [
            {
                item: "forestry:beeswax",
                chance: 1.0
            },
            {
                item: "forestry:experience_drop",
                chance: 0.9
            },
            {
                item: "minecraft:sculk",
                chance: 0.3
            },
            {
                item: "minecraft:sculk_vein",
                chance: 0.2
            }
        ],
        ["forestry:centrifuge/sculken_comb"]
    );
});
