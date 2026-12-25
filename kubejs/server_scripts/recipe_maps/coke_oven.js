ServerEvents.recipes((event) => {
    // Recipe Removal
    event.remove({ id: "tfc_ie_addon:cokeoven/bituminous_coal" });
    event.remove({ id: "immersiveengineering:cokeoven/coke" });
    event.remove({ id: "tfc_ie_addon:cokeoven/lignite" });
    event.remove({ id: "immersiveengineering:cokeoven/coke_block" });
    event.remove({ id: "immersiveengineering:cokeoven/charcoal" });

    // Block of Coal Coke
    global.simpleCokeOvenRecipe(event, "#forge:storage_blocks/coal", "tfcreborn:coal_coke_block", 4500, 16200);

    // Coal Coke
    global.simpleCokeOvenRecipe(event, "tfc:ore/lignite", "tfcreborn:coal_coke", 250, 1800);
    global.simpleCokeOvenRecipe(event, "tfc:ore/bituminous_coal", "tfcreborn:coal_coke", 500, 1800);
    global.simpleCokeOvenRecipe(event, "tfcoreprocessing:kindle/coal_pellets", "tfcreborn:coal_coke", 500, 1800);
    global.simpleCokeOvenRecipe(
        event,
        "tfcoreprocessing:kindle/coal_briquette",
        "tfcreborn:coal_coke",
        500 * 4,
        1800 * 4,
        4
    );

    // Charcoal
    global.simpleCokeOvenRecipe(event, "#tfc:firepit_logs", "minecraft:charcoal", 500, 900);
    global.simpleCokeOvenRecipe(event, "#tfcoreprocessing:wood_pellets", "minecraft:charcoal", 250, 900);
    global.simpleCokeOvenRecipe(event, "#tfcoreprocessing:firelogs", "minecraft:charcoal", 250 * 4, 900 * 4, 4);
});
