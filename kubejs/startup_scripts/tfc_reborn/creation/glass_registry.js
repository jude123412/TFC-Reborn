StartupEvents.registry("item", (event) => {
    // Glass Registry

    // Mana Glass Batch
    event
        .create("tfcreborn:mana_glass_batch")
        .texture("tfcreborn:item/mana_glass_batch")
        .translationKey("tfcreborn:item/mana_glass_batch")
        .tag("tfc:glass_batches")
        .tag("tfc:glass_batches_tier_2");

    // Alf Glass Batch
    event
        .create("tfcreborn:alf_glass_batch")
        .texture("tfcreborn:item/alf_glass_batch")
        .translationKey("tfcreborn:item/alf_glass_batch")
        .tag("tfc:glass_batches")
        .tag("tfc:glass_batches_tier_3");

    // Slag Glass Batch
    event
        .create("tfcreborn:slag_glass_batch")
        .texture("tfcreborn:item/slag_glass_batch")
        .translationKey("tfcreborn:item/slag_glass_batch")
        .tag("tfc:glass_batches")
        .tag("tfc:glass_batches_not_tier_1");

    // Glass Insulator
    event
        .create("tfcreborn:glass_insulator")
        .texture("tfcreborn:item/glass_insulator")
        .translationKey("tfcreborn:item/glass_insulator");
});
