LootJS.modifiers((event) => {
    const ore_collector = {};

    // Ore Collector 9000
    for (const ore in global.ores) {
        let o = global.ores[ore];

        // Collect Poor Ore Loot
        if (o.ore_poor && o.poor_ore_piece) {
            ore_collector[`ore_poor_${ore}`] = {
                ore: o.ore_poor,
                ore_piece: o.poor_ore_piece
            };
        }

        // Collect Normal Ore Loot
        if (o.ore_normal && o.normal_ore_piece) {
            ore_collector[`ore_normal_${ore}`] = {
                ore: o.ore_normal,
                ore_piece: o.normal_ore_piece
            };
        }

        // Collect Rich Ore Loot
        if (o.ore_rich && o.rich_ore_piece) {
            ore_collector[`ore_rich_${ore}`] = {
                ore: o.ore_rich,
                ore_piece: o.rich_ore_piece
            };
        }

        // Collect Gemstone Ore Loot
        if (o.ore_gem && o.gem_ore_piece) {
            ore_collector[`ore_gem_${ore}`] = {
                ore: o.ore_gem,
                ore_piece: o.gem_ore_piece
            };
        }
    }

    // Allows TFC ores to drop experience
    // and be affected by fortune
    for (const ores in ore_collector) {
        let collected = ore_collector[ores];

        for (const stone in global.stone_types) {
            event
                .addBlockLootModifier(new RegExp(`${collected.ore}/${stone}`))
                .removeLoot(Ingredient.all)
                .pool((p) => {
                    p.addLoot(`${collected.ore_piece}`);
                    p.applyOreBonus("minecraft:fortune");
                })
                .pool((p) => {
                    p.randomChance(0.75);
                    p.dropExperience(1);
                })
                .pool((p) => {
                    p.randomChance(0.25);
                    p.dropExperience(1);
                });
        }
    }
});
