ServerEvents.recipes((event) => {
    // Block of Coal Coke
    event.remove({ id: "tfc_ie_addon:cokeoven/bituminous_coal" });
    event.remove({ id: "immersiveengineering:cokeoven/coke" });
    event.remove({ id: "tfc_ie_addon:cokeoven/lignite" });
    event.custom({
        type: "immersiveengineering:coke_oven",
        creosote: 4500,
        input: {
            tag: "forge:storage_blocks/coal"
        },
        result: {
            item: "tfcreborn:coal_coke_block"
        },
        time: 16200
    });

    // Coal Coke
    event.remove({ id: "immersiveengineering:cokeoven/coke_block" });
    event.custom({
        type: "immersiveengineering:coke_oven",
        creosote: 500,
        input: {
            item: "tfc:ore/bituminous_coal"
        },
        result: {
            item: "tfcreborn:coal_coke"
        },
        time: 1800
    });
    event.custom({
        type: "immersiveengineering:coke_oven",
        creosote: 500,
        input: {
            item: "tfcoreprocessing:kindle/coal_pellets"
        },
        result: {
            item: "tfcreborn:coal_coke"
        },
        time: 1800
    });
    event.custom({
        type: "immersiveengineering:coke_oven",
        creosote: 500 * 4,
        input: {
            item: "tfcoreprocessing:kindle/coal_briquette"
        },
        result: {
            item: "tfcreborn:coal_coke",
            count: 4
        },
        time: 1800 * 4
    });
    event.custom({
        type: "immersiveengineering:coke_oven",
        creosote: 250,
        input: {
            item: "tfc:ore/lignite"
        },
        result: {
            item: "tfcreborn:coal_coke"
        },
        time: 1800
    });

    // Charcoal
    event.remove({ id: "immersiveengineering:cokeoven/charcoal" });
    event.custom({
        type: "immersiveengineering:coke_oven",
        creosote: 250,
        input: {
            tag: "tfc:firepit_logs"
        },
        result: {
            item: "minecraft:charcoal"
        },
        time: 900
    });
    event.custom({
        type: "immersiveengineering:coke_oven",
        creosote: 250,
        input: {
            tag: "tfcoreprocessing:wood_pellets"
        },
        result: {
            item: "minecraft:charcoal"
        },
        time: 900
    });
    event.custom({
        type: "immersiveengineering:coke_oven",
        creosote: 250 * 4,
        input: {
            tag: "tfcoreprocessing:firelogs"
        },
        result: {
            item: "minecraft:charcoal",
            count: 4
        },
        time: 900 * 4
    });
});
