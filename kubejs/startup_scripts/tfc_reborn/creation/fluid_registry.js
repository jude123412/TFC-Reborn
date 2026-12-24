StartupEvents.registry("fluid", (event) => {
    // Nitrate Solution
    event
        .create("tfcreborn:nitrate_solution")
        .thinTexture(0xfff9bf)
        .bucketColor(0xfff9bf)
        .tag("tfc:usable_in_wooden_bucket")
        .tag("tfc:usable_in_red_steel_bucket")
        .tag("tfc:usable_in_barrel");
});
