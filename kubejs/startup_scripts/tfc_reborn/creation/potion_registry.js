const manifestPath = "config/tfcreborn/potions.json";

StartupEvents.registry("fluid", (event) => {
    const manifest = JsonIO.read(manifestPath);

    if (manifest == null) {
        console.warn("[TFC Reborn] Potion manifest missing. Restart Minecraft after it is generated.");
        return;
    }

    const potions = manifest.potions;
    potions.forEach((potion) => {
        const id = potion.id;
        const color = potion.color;

        const parts = id.split(":");

        const fluidId = `tfcreborn:potion/${parts[0]}/${parts[1]}`;

        event
            .create(fluidId)
            .thinTexture(color)
            .bucketColor(color)
            .stillTexture('create:fluid/potion_still')
            .flowingTexture('create:fluid/potion_flow')
            .noBlock()
            .noBucket()
            .tag("tfc:usable_in_wooden_bucket")
            .tag("tfc:usable_in_red_steel_bucket")
            .tag("tfc:usable_in_blue_steel_bucket")
            .tag("tfc:usable_in_jug")
            .tag("tfc:usable_in_barrel");
    });
});
