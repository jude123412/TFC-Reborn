LootJS.modifiers((event) => {

    // Barrel
    event.addBlockLootModifier('minecraft:barrel')
        .removeLoot('tfc:wood/lumber/oak')
        .addLoot('minecraft:barrel')
})