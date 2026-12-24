JEIKubeJSEvents.registerRecipes((event) => {
    // Surface Chromium Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.surface_chromite"))
            .text("range", "40 - 130")
            .slot("ore1", "firmalife:ore/small_chromite")
            .slot("ore2", "firmalife:ore/poor_chromite")
            .slot("ore3", "firmalife:ore/normal_chromite")
            .slot("ore4", "firmalife:ore/rich_chromite")
            .slot("rock1", "tfc:rock/raw/rhyolite")
            .slot("rock2", "tfc:rock/raw/basalt")
            .slot("rock3", "tfc:rock/raw/andesite")
            .slot("rock4", "tfc:rock/raw/dacite")
            .slot("rock5", "tfc:rock/raw/quartzite")
            .slot("rock6", "tfc:rock/raw/slate")
            .slot("rock7", "tfc:rock/raw/phyllite")
            .slot("rock8", "tfc:rock/raw/schist")
            .slot("rock9", "tfc:rock/raw/gneiss")
            .slot("rock10", "tfc:rock/raw/marble")
    );

    // Chromium Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.chromite"))
            .text("range", "-64 - 20")
            .slot("ore1", "firmalife:ore/small_chromite")
            .slot("ore2", "firmalife:ore/poor_chromite")
            .slot("ore3", "firmalife:ore/normal_chromite")
            .slot("ore4", "firmalife:ore/rich_chromite")
            .slot("rock1", "tfc:rock/raw/granite")
            .slot("rock2", "tfc:rock/raw/diorite")
            .slot("rock3", "tfc:rock/raw/gabbro")
            .slot("rock4", "tfc:rock/raw/quartzite")
            .slot("rock5", "tfc:rock/raw/slate")
            .slot("rock6", "tfc:rock/raw/phyllite")
            .slot("rock7", "tfc:rock/raw/schist")
            .slot("rock8", "tfc:rock/raw/gneiss")
            .slot("rock9", "tfc:rock/raw/marble")
    );

    // Bauxite Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.bauxite"))
            .text("range", "-64 - 100")
            .slot("ore1", "tfc_ie_addon:ore/small_bauxite")
            .slot("ore2", "tfc_ie_addon:ore/poor_bauxite")
            .slot("ore3", "tfc_ie_addon:ore/normal_bauxite")
            .slot("ore4", "tfc_ie_addon:ore/rich_bauxite")
            .slot("rock1", "tfc:rock/raw/shale")
            .slot("rock2", "tfc:rock/raw/claystone")
            .slot("rock2", "tfc:rock/raw/limestone")
            .slot("rock3", "tfc:rock/raw/conglomerate")
            .slot("rock4", "tfc:rock/raw/dolomite")
            .slot("rock5", "tfc:rock/raw/chert")
            .slot("rock6", "tfc:rock/raw/chalk")
            .slot("rock7", "tfc:rock/raw/quartzite")
            .slot("rock8", "tfc:rock/raw/slate")
            .slot("rock9", "tfc:rock/raw/phyllite")
            .slot("rock10", "tfc:rock/raw/schist")
            .slot("rock11", "tfc:rock/raw/gneiss")
            .slot("rock12", "tfc:rock/raw/marble")
    );

    // Galena Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.galena"))
            .text("range", "-64 - 75")
            .slot("ore1", "tfc_ie_addon:ore/small_galena")
            .slot("ore2", "tfc_ie_addon:ore/poor_galena")
            .slot("ore3", "tfc_ie_addon:ore/normal_galena")
            .slot("ore4", "tfc_ie_addon:ore/rich_galena")
            .slot("rock1", "tfc:rock/raw/quartzite")
            .slot("rock2", "tfc:rock/raw/slate")
            .slot("rock3", "tfc:rock/raw/phyllite")
            .slot("rock4", "tfc:rock/raw/schist")
            .slot("rock5", "tfc:rock/raw/gneiss")
            .slot("rock6", "tfc:rock/raw/marble")
            .slot("rock7", "tfc:rock/raw/rhyolite")
            .slot("rock8", "tfc:rock/raw/basalt")
            .slot("rock9", "tfc:rock/raw/andesite")
            .slot("rock10", "tfc:rock/raw/dacite")
            .slot("rock11", "tfc:rock/raw/granite")
            .slot("rock12", "tfc:rock/raw/diorite")
            .slot("rock13", "tfc:rock/raw/gabbro")
    );

    // Uraninite Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.uraninite"))
            .text("range", "-64 - 20")
            .slot("ore1", "tfc_ie_addon:ore/small_uraninite")
            .slot("ore2", "tfc_ie_addon:ore/poor_uraninite")
            .slot("ore3", "tfc_ie_addon:ore/normal_uraninite")
            .slot("ore4", "tfc_ie_addon:ore/rich_uraninite")
            .slot("rock1", "tfc:rock/raw/quartzite")
            .slot("rock2", "tfc:rock/raw/slate")
            .slot("rock3", "tfc:rock/raw/phyllite")
            .slot("rock4", "tfc:rock/raw/schist")
            .slot("rock5", "tfc:rock/raw/gneiss")
            .slot("rock6", "tfc:rock/raw/marble")
            .slot("rock7", "tfc:rock/raw/rhyolite")
            .slot("rock8", "tfc:rock/raw/basalt")
            .slot("rock9", "tfc:rock/raw/andesite")
            .slot("rock10", "tfc:rock/raw/dacite")
    );

    // Native Copper Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.native_copper"))
            .text("range", "40 - 130")
            .slot("ore1", "tfc:ore/small_native_copper")
            .slot("ore2", "tfc:ore/poor_native_copper")
            .slot("ore3", "tfc:ore/normal_native_copper")
            .slot("ore4", "tfc:ore/rich_native_copper")
            .slot("rock1", "tfc:rock/raw/granite")
            .slot("rock2", "tfc:rock/raw/diorite")
            .slot("rock3", "tfc:rock/raw/gabbro")
    );

    // Native Gold Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.native_gold"))
            .text("range", "-64 - 70")
            .slot("ore1", "tfc:ore/small_native_gold")
            .slot("ore2", "tfc:ore/poor_native_gold")
            .slot("ore3", "tfc:ore/normal_native_gold")
            .slot("ore4", "tfc:ore/rich_native_gold")
            .slot("rock1", "tfc:rock/raw/rhyolite")
            .slot("rock2", "tfc:rock/raw/basalt")
            .slot("rock3", "tfc:rock/raw/andesite")
            .slot("rock4", "tfc:rock/raw/dacite")
            .slot("rock5", "tfc:rock/raw/granite")
            .slot("rock6", "tfc:rock/raw/diorite")
            .slot("rock7", "tfc:rock/raw/gabbro")
    );

    // Hematite Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.hematite"))
            .text("range", "10 - 90")
            .slot("ore1", "tfc:ore/small_hematite")
            .slot("ore2", "tfc:ore/poor_hematite")
            .slot("ore3", "tfc:ore/normal_hematite")
            .slot("ore4", "tfc:ore/rich_hematite")
            .slot("rock1", "tfc:rock/raw/rhyolite")
            .slot("rock2", "tfc:rock/raw/basalt")
            .slot("rock3", "tfc:rock/raw/andesite")
            .slot("rock4", "tfc:rock/raw/dacite")
    );

    // Surface Native Silver Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.surface_native_silver"))
            .text("range", "90 - 180")
            .slot("ore1", "tfc:ore/small_native_silver")
            .slot("ore2", "tfc:ore/poor_native_silver")
            .slot("ore3", "tfc:ore/normal_native_silver")
            .slot("ore4", "tfc:ore/rich_native_silver")
            .slot("rock1", "tfc:rock/raw/granite")
            .slot("rock2", "tfc:rock/raw/diorite")
    );

    // Native Silver Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.native_silver"))
            .text("range", "-64 - 20")
            .slot("ore1", "tfc:ore/small_native_silver")
            .slot("ore2", "tfc:ore/poor_native_silver")
            .slot("ore3", "tfc:ore/normal_native_silver")
            .slot("ore4", "tfc:ore/rich_native_silver")
            .slot("rock1", "tfc:rock/raw/granite")
            .slot("rock2", "tfc:rock/raw/diorite")
            .slot("rock3", "tfc:rock/raw/schist")
            .slot("rock4", "tfc:rock/raw/gneiss")
    );

    // Cassiterite Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.cassiterite"))
            .text("range", "80 - 180")
            .slot("ore1", "tfc:ore/small_cassiterite")
            .slot("ore2", "tfc:ore/poor_cassiterite")
            .slot("ore3", "tfc:ore/normal_cassiterite")
            .slot("ore4", "tfc:ore/rich_cassiterite")
            .slot("rock1", "tfc:rock/raw/granite")
            .slot("rock2", "tfc:rock/raw/diorite")
            .slot("rock3", "tfc:rock/raw/gabbro")
    );

    // Surface Bismuthinite Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.surface_bismuthinite"))
            .text("range", "40 - 130")
            .slot("ore1", "tfc:ore/small_bismuthinite")
            .slot("ore2", "tfc:ore/poor_bismuthinite")
            .slot("ore3", "tfc:ore/normal_bismuthinite")
            .slot("ore4", "tfc:ore/rich_bismuthinite")
            .slot("rock1", "tfc:rock/raw/shale")
            .slot("rock2", "tfc:rock/raw/claystone")
            .slot("rock2", "tfc:rock/raw/limestone")
            .slot("rock3", "tfc:rock/raw/conglomerate")
            .slot("rock4", "tfc:rock/raw/dolomite")
            .slot("rock5", "tfc:rock/raw/chert")
            .slot("rock6", "tfc:rock/raw/chalk")
    );

    // Bismuthinite Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.bismuthinite"))
            .text("range", "-64 - 20")
            .slot("ore1", "tfc:ore/small_bismuthinite")
            .slot("ore2", "tfc:ore/poor_bismuthinite")
            .slot("ore3", "tfc:ore/normal_bismuthinite")
            .slot("ore4", "tfc:ore/rich_bismuthinite")
            .slot("rock1", "tfc:rock/raw/granite")
            .slot("rock2", "tfc:rock/raw/diorite")
            .slot("rock3", "tfc:rock/raw/gabbro")
    );

    // Garnierite Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.garnierite"))
            .text("range", "-64 - 0")
            .slot("ore1", "tfc:ore/small_garnierite")
            .slot("ore2", "tfc:ore/poor_garnierite")
            .slot("ore3", "tfc:ore/normal_garnierite")
            .slot("ore4", "tfc:ore/rich_garnierite")
            .slot("rock1", "tfc:rock/raw/granite")
            .slot("rock2", "tfc:rock/raw/diorite")
            .slot("rock3", "tfc:rock/raw/gabbro")
    );

    // Malachite Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.malachite"))
            .text("range", "-30 - 130")
            .slot("ore1", "tfc:ore/small_malachite")
            .slot("ore2", "tfc:ore/poor_malachite")
            .slot("ore3", "tfc:ore/normal_malachite")
            .slot("ore4", "tfc:ore/rich_malachite")
            .slot("rock1", "tfc:rock/raw/marble")
            .slot("rock2", "tfc:rock/raw/limestone")
            .slot("rock3", "tfc:rock/raw/chalk")
            .slot("rock4", "tfc:rock/raw/dolomite")
    );

    // Magnetite Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.magnetite"))
            .text("range", "10 - 90")
            .slot("ore1", "tfc:ore/small_magnetite")
            .slot("ore2", "tfc:ore/poor_magnetite")
            .slot("ore3", "tfc:ore/normal_magnetite")
            .slot("ore4", "tfc:ore/rich_magnetite")
            .slot("rock1", "tfc:rock/raw/shale")
            .slot("rock2", "tfc:rock/raw/claystone")
            .slot("rock2", "tfc:rock/raw/limestone")
            .slot("rock3", "tfc:rock/raw/conglomerate")
            .slot("rock4", "tfc:rock/raw/dolomite")
            .slot("rock5", "tfc:rock/raw/chert")
            .slot("rock6", "tfc:rock/raw/chalk")
    );

    // Limonite Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.limonite"))
            .text("range", "10 - 90")
            .slot("ore1", "tfc:ore/small_limonite")
            .slot("ore2", "tfc:ore/poor_limonite")
            .slot("ore3", "tfc:ore/normal_limonite")
            .slot("ore4", "tfc:ore/rich_limonite")
            .slot("rock1", "tfc:rock/raw/shale")
            .slot("rock2", "tfc:rock/raw/claystone")
            .slot("rock2", "tfc:rock/raw/limestone")
            .slot("rock3", "tfc:rock/raw/conglomerate")
            .slot("rock4", "tfc:rock/raw/dolomite")
            .slot("rock5", "tfc:rock/raw/chert")
            .slot("rock6", "tfc:rock/raw/chalk")
    );

    // Surface Sphalerite Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.surface_sphalerite"))
            .text("range", "40 - 130")
            .slot("ore1", "tfc:ore/small_sphalerite")
            .slot("ore2", "tfc:ore/poor_sphalerite")
            .slot("ore3", "tfc:ore/normal_sphalerite")
            .slot("ore4", "tfc:ore/rich_sphalerite")
            .slot("rock1", "tfc:rock/raw/rhyolite")
            .slot("rock2", "tfc:rock/raw/basalt")
            .slot("rock3", "tfc:rock/raw/andesite")
            .slot("rock4", "tfc:rock/raw/dacite")
    );

    // Sphalerite Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.sphalerite"))
            .text("range", "-64 - 20")
            .slot("ore1", "tfc:ore/small_sphalerite")
            .slot("ore2", "tfc:ore/poor_sphalerite")
            .slot("ore3", "tfc:ore/normal_sphalerite")
            .slot("ore4", "tfc:ore/rich_sphalerite")
            .slot("rock1", "tfc:rock/raw/granite")
            .slot("rock2", "tfc:rock/raw/diorite")
            .slot("rock3", "tfc:rock/raw/gabbro")
    );

    // Tetrahedrite Vein
    event.add("tfcreborn:tfc_ore_veins", (r) =>
        r
            .text("title", Text.translate("jei.tfcreborn.tfc_ore_veins.tetrahedrite"))
            .text("range", "-30 - 170")
            .slot("ore1", "tfc:ore/small_tetrahedrite")
            .slot("ore2", "tfc:ore/poor_tetrahedrite")
            .slot("ore3", "tfc:ore/normal_tetrahedrite")
            .slot("ore4", "tfc:ore/rich_tetrahedrite")
            .slot("rock1", "tfc:rock/raw/quartzite")
            .slot("rock2", "tfc:rock/raw/slate")
            .slot("rock3", "tfc:rock/raw/phyllite")
            .slot("rock4", "tfc:rock/raw/schist")
            .slot("rock5", "tfc:rock/raw/gneiss")
            .slot("rock6", "tfc:rock/raw/marble")
    );
});
