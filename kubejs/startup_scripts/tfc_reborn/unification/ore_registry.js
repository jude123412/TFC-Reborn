StartupEvents.registry("item", (event) => {
    // TFC Ore Additions
    for (const ore in global.ores) {
        let o = global.ores[ore];

        // Ore Powder
        global.createIfNeeded(o.ore_powder, () => {
            event
                .create(o.ore_powder)
                .texture(o.ore_powder.replace(":", ":item/"))
                .tag("forge:dusts")
                .tag(`forge:dusts/${o.ore_powder.replace("tfcreborn:powder/", "")}`)
                .tag(`tfc:powders`);
        });

        // Ore Pellet
        global.createIfNeeded(o.ore_pellet, () => {
            event.create(o.ore_pellet).texture(`tfcreborn:item/pellet/${ore}`).tag("tfcoreprocessing:pellets");
        });

        // Ore Refined Powder
        global.createIfNeeded(o.ore_refined_powder, () => {
            event.create(o.ore_refined_powder).texture(`tfcreborn:item/refined/${ore}`).tag("tfcoreprocessing:refined");
        });

        // Ore Compressed Powder
        global.createIfNeeded(o.ore_compressed_powder, () => {
            event
                .create(o.ore_compressed_powder)
                .texture(`tfcreborn:item/compressed/${ore}`)
                .tag("tfcoreprocessing:compressed");
        });

        // Ore Roasted Powder
        global.createIfNeeded(o.ore_roasted_powder, () => {
            event.create(o.ore_roasted_powder).texture(`tfcreborn:item/roasted/${ore}`).tag("tfcoreprocessing:roasted");
        });

        // Ore Roasted Brick
        global.createIfNeeded(o.ore_roasted_brick, () => {
            event
                .create(o.ore_roasted_brick)
                .texture(`tfcreborn:item/roasted_brick/${ore}`)
                .tag("tfcoreprocessing:roasted_brick");
        });

        // Gem
        global.createIfNeeded(o.gem_ore_piece, () => {
            event.create(o.gem_ore_piece).texture(`tfcreborn:item/ore/${ore}`).tag("tfc:ore_pieces");
        });
    }
});

StartupEvents.registry("block", (event) => {
    // TFC Ore Additions
    // Block Registry
    for (const ore in global.ores) {
        let o = global.ores[ore];

        // Ore Sand
        if (o.ore_sand != null) {
            global.createIfNeeded(o.ore_sand, () => {
                event
                    .create(o.ore_sand, "falling")
                    .textureAll(o.ore_sand.replace(":", ":block/"))
                    .sandSoundType()
                    .hardness(1)
                    .resistance(1)
                    .requiresTool(true)
                    .tagBlock("minecraft:mineable/shovel");
            });
        }

        if (o.ore_gem && o.ore_gem.startsWith("tfcreborn:")) {
            for (const stone in global.stone_types) {
                global.createIfNeeded(`${o.ore_gem}/${stone}`, () => {
                    event
                        .create(`${o.ore_gem}/${stone}`)
                        .model(`${o.ore_gem.replace(":", ":block/")}/${stone}`)
                        .stoneSoundType()
                        .hardness(6.5)
                        .resistance(10)
                        .requiresTool(true)
                        .renderType("cutout")
                        .tagBoth("forge:ores")
                        .tagBoth(`forge:ores/${ore}`)
                        .tagBlock("tfc:can_collapse")
                        .tagBlock("tfc:can_start_collapse")
                        .tagBlock("tfc:monsters_spawn_on")
                        .tagBlock("tfc:powderkeg_breaking_blocks")
                        .tagBlock("tfc:prospectable")
                        .tagBlock("minecraft:mineable/pickaxe")
                        .tagBlock("minecraft:needs_stone_tool");
                });
            }
        }
    }
});

StartupEvents.registry("fluid", (event) => {
    // TFC Ore Additions
    // Fluid Registry
    for (const ore in global.ores) {
        let o = global.ores[ore];

        // Slurry
        if (o.ore_slurry_color != null) {
            global.createIfNeeded(o.ore_slurry, () => {
                event
                    .create(o.ore_slurry)
                    .thinTexture(o.ore_slurry_color)
                    .bucketColor(o.ore_slurry_color)
                    .tag("tfc:usable_in_wooden_bucket")
                    .tag("tfc:usable_in_red_steel_bucket")
                    .tag("tfc:usable_in_barrel");
            });
        }
    }
});
