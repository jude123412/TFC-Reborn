JEIKubeJSEvents.registerCategories((event) => {
    // Railcraft Fluid Boiler Fuel
    event.create("tfcreborn:railcraft_fluid_boiler", (cat) =>
        cat
            .title(Text.translate("jei.tfcreborn.liquid_boiler_fuel.category"))
            .icon("railcraft:fluid_fueled_firebox")
            .size(48, 50)
            .inputTank("fuel", 4, 2, 16, 47, 1000)
            .flame(30, 18, 200)
            .catalyst("railcraft:fluid_fueled_firebox")
            .catalyst("railcraft:high_pressure_steam_boiler_tank")
            .catalyst("railcraft:low_pressure_steam_boiler_tank")
    );

    // Railcraft Solid Boiler Fuel
    event.create("tfcreborn:railcraft_solid_boiler", (cat) =>
        cat
            .title(Text.translate("jei.tfcreborn.solid_boiler_fuel.category"))
            .icon("railcraft:solid_fueled_firebox")
            .size(48, 50)
            .inputSlot("fuel", 4, 17)
            .flame(30, 18, 200)
            .catalyst("railcraft:solid_fueled_firebox")
            .catalyst("railcraft:high_pressure_steam_boiler_tank")
            .catalyst("railcraft:low_pressure_steam_boiler_tank")
    );

    // TFC Ore Veins
    event.create("tfcreborn:tfc_ore_veins", (cat) =>
        cat
            .title(Text.translate("jei.tfcreborn.tfc_ore_veins.category"))
            .icon("tfc:metal/propick/copper")
            .catalyst("tfc:metal/propick/copper")
            .catalyst("tfc:metal/propick/bronze")
            .catalyst("tfc:metal/propick/bismuth_bronze")
            .catalyst("tfc:metal/propick/black_bronze")
            .catalyst("tfc:metal/propick/wrought_iron")
            .catalyst("tfc:metal/propick/steel")
            .catalyst("tfc:metal/propick/black_steel")
            .catalyst("tfc:metal/propick/blue_steel")
            .catalyst("tfc:metal/propick/red_steel")
            .catalyst("rosia:purple_steel_propick")
            .catalyst("scannable:scanner")
            .catalyst("rosia:prospecting_kit")
            .size(150, 112)
            .outputSlot("ore1", 8, 16)
            .outputSlot("ore2", 34, 16)
            .outputSlot("ore3", 60, 16)
            .outputSlot("ore4", 86, 16)
            .inputSlot("rock1", 4, 74)
            .inputSlot("rock2", 22, 74)
            .inputSlot("rock3", 40, 74)
            .inputSlot("rock4", 58, 74)
            .inputSlot("rock5", 76, 74)
            .inputSlot("rock6", 94, 74)
            .inputSlot("rock7", 112, 74)
            .inputSlot("rock8", 130, 74)
            .inputSlot("rock9", 4, 92)
            .inputSlot("rock10", 22, 92)
            .inputSlot("rock11", 40, 92)
            .inputSlot("rock12", 58, 92)
            .inputSlot("rock13", 76, 92)
            .inputSlot("rock14", 94, 92)
            .inputSlot("rock15", 112, 92)
            .inputSlot("rock16", 130, 92)
            .text("title", 3, 0)
            .text("range", 38, 54)
            .label(3, 54, Text.translate("jei.tfcreborn.tfc_ore_veins.height"))
            .label(3, 64, Text.translate("jei.tfcreborn.tfc_ore_veins.stone"))
    );
});
