LootJS.modifiers((event) => {

    // Adds approximetly 1/1111 chance for raw 
    // TFC rock blocks to drop an uncut gem.
    // Yes, I'm brining it back...

    const chances = {
        raw: 0.0009,
        hardened: 0.0027
    }

    for (const variant in chances) {
        let totalChance = chances[variant]

        for (const rock in global.stone_types) {
            let stone = global.stone_types[rock]
            let gems = stone.extra_drops
            let chance = totalChance / gems.length

            let modifier = event.addBlockLootModifier(`tfc:rock/${variant}/${rock}`)

            let entries = []

            for (const gem of gems) {
                entries.push(
                    LootEntry.of(gem).when(c => c.randomChance(chance))
                )
            }

            modifier.addAlternativesLoot(entries)
        }
    }
})