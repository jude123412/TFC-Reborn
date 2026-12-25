const PotionRegistry = Java.loadClass("com.tfcreborn.common.registry.PotionBrewingRegistry");

ServerEvents.loaded(() => {
    const potions = PotionRegistry.getPotions();

    console.log(`Total registered potions: ${potions.size()}`);

    potions.forEach((potion, entry) => {
        console.log(`Potion found: ${entry.id()}`);
    });
});
