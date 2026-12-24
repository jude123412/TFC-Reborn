function addBurnTime(event, item, burnTime) {
    event.modify(item, (modifiedItem) => {
        modifiedItem.burnTime = burnTime;
    });
}

ItemEvents.modification((event) => {
    addBurnTime(event, "beneath:cursecoal", 1600);
    addBurnTime(event, "tfc:powder/charcoal", 400);
    addBurnTime(event, "tfcoreprocessing:kindle/charcoal_pellets", 1600);
    addBurnTime(event, "tfcoreprocessing:kindle/charcoal_briquette", 8000);
    addBurnTime(event, "tfcoreprocessing:kindle/coal_pellets", 1600);
    addBurnTime(event, "tfcoreprocessing:kindle/coal_briquette", 8000);
    addBurnTime(event, "kubejs:coal_coke_block", 32000);
    addBurnTime(event, "kubejs:coal_coke", 3200);
    addBurnTime(event, "avaritia:refined_coal_block", 8000);
    addBurnTime(event, "kubejs:powder/coal", 400);
    addBurnTime(event, "tfcoreprocessing:kindle/wood_pellets", 150);
    addBurnTime(event, "tfcoreprocessing:kindle/firelog", 800);
    addBurnTime(event, "tfcoreprocessing:kindle/bamboo_pellets", 150);
    addBurnTime(event, "tfcoreprocessing:kindle/bamboo_firelog", 800);
    addBurnTime(event, "tfcoreprocessing:kindle/palm_fiber_pellets", 150);
    addBurnTime(event, "tfcoreprocessing:kindle/palm_fiber_firelog", 800);
    addBurnTime(event, "tfcoreprocessing:kindle/coke_pellets", 3200);
    addBurnTime(event, "tfcoreprocessing:kindle/coke_briquette", 16000);
});
