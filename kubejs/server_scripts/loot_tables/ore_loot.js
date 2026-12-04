LootJS.modifiers((event) => {
    const ore_collector = {}

    // Allows TFC ores to drop experience
    // and be affected by fortune
    for(const ore in global.ores) {
        let o = global.ores[ore]

        if (o.ore_poor && o.poor_ore_piece) {
            ore_collector[`ore_poor_${ore}`] = {
                ore: o.ore_poor,
                ore_piece: o.poor_ore_piece
            }
        }

        if (o.ore_normal && o.normal_ore_piece) {
            ore_collector[`ore_normal_${ore}`] = {
                ore: o.ore_normal,
                ore_piece: o.normal_ore_piece
            }
        }

        if (o.ore_rich && o.rich_ore_piece) {
            ore_collector[`ore_rich_${ore}`] = {
                ore: o.ore_rich,
                ore_piece: o.rich_ore_piece
            }
        }

        if (o.ore_gem && o.gem_ore_piece) {
            ore_collector[`ore_gem_${ore}`] = {
                ore: o.ore_gem,
                ore_piece: o.gem_ore_piece
            }
        }
    }

    for (const ores in ore_collector) {
        let collected = ore_collector[ores]

        for (const stone in global.stone_types) {
            event.addBlockLootModifier(new RegExp(`${collected.ore}${stone}`))
                .removeLoot(`${collected.ore_piece}`)
                .pool(p => {
                    p.addLoot(`${collected.ore_piece}`)
                    p.applyOreBonus('minecraft:fortune');
                })
                .pool(p => {
                    p.randomChance(0.75);
                    p.dropExperience(1);
                })
                .pool(p => {
                    p.randomChance(0.25);
                    p.dropExperience(1);
                });
        }
    }
})