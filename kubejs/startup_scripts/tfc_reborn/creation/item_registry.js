StartupEvents.registry("item", (event) => {
    // Obsidian Powder
    event
        .create("tfcreborn:powder/obsidian")
        .texture("tfcreborn:item/powder/obsidian")
        .translationKey("tfcreborn:item/powder/obsidian")
        .tag("forge:dusts")
        .tag("forge:dusts/obsidian");

    // Sawdust
    event
        .create("tfcreborn:powder/wood")
        .texture("tfcreborn:item/powder/wood")
        .translationKey("tfcreborn:item/powder/wood")
        .tag("forge:dusts")
        .tag("forge:dusts/wood")
        .tag("forge:sawdust");

    // Coal Coke
    event
        .create("tfcreborn:coal_coke")
        .texture("tfcreborn:item/coal_coke")
        .translationKey("tfcreborn:item/coal_coke")
        .tag("forge:coal_coke")
        .tag("tfc:forge_fuel")
        .tag("rosia:fire_box_fuel");

    // Iron Sawblade
    event
        .create("tfcreborn:iron_sawblade")
        .texture("tfcreborn:item/iron_sawblade")
        .translationKey("tfcreborn:item/iron_sawblade")
        .tag("forge:sawblades");

    // Elytra Left
    event
        .create("tfcreborn:elytra/left_wing")
        .texture("tfcreborn:item/elytra_left_wing")
        .translationKey("tfcreborn:item/elytra_left_wing");

    // Elytra Right
    event
        .create("tfcreborn:elytra/right_wing")
        .texture("tfcreborn:item/elytra_right_wing")
        .translationKey("tfcreborn:item/elytra_right_wing");

    // Refractory Clay
    event
        .create("tfcreborn:refractory_clay")
        .texture("tfcreborn:item/refractory_clay")
        .translationKey("tfcreborn:item/refractory_clay")
        .tag("tfc:refractory_clay_knapping")
        .tag("tfc:any_knapping")
        .tag("forge:refractory_clay");

    // Quicklime
    event.create("tfcreborn:quicklime").texture("tfcreborn:item/quicklime").translationKey("tfcreborn:item/quicklime");

    // Loose Brown Sandstone
    event
        .create("tfcreborn:sandstone/loose/brown")
        .texture("tfcreborn:item/sandstone/loose/brown")
        .translationKey("tfcreborn:item/sandstone/loose/brown")
        .tag("tfcreborn:knapping/sandstone")
        .tag("tfc:any_knapping")
        .tag("tfc:rock_knapping");

    // Loose White Sandstone
    event
        .create("tfcreborn:sandstone/loose/white")
        .texture("tfcreborn:item/sandstone/loose/white")
        .translationKey("tfcreborn:item/sandstone/loose/white")
        .tag("tfcreborn:knapping/sandstone")
        .tag("tfc:any_knapping")
        .tag("tfc:rock_knapping");

    // Loose Black Sandstone
    event
        .create("tfcreborn:sandstone/loose/black")
        .texture("tfcreborn:item/sandstone/loose/black")
        .translationKey("tfcreborn:item/sandstone/loose/black")
        .tag("tfcreborn:knapping/sandstone")
        .tag("tfc:any_knapping")
        .tag("tfc:rock_knapping");

    // Loose Red Sandstone
    event
        .create("tfcreborn:sandstone/loose/red")
        .texture("tfcreborn:item/sandstone/loose/red")
        .translationKey("tfcreborn:item/sandstone/loose/red")
        .tag("tfcreborn:knapping/sandstone")
        .tag("tfc:any_knapping")
        .tag("tfc:rock_knapping");

    // Loose Yellow Sandstone
    event
        .create("tfcreborn:sandstone/loose/yellow")
        .texture("tfcreborn:item/sandstone/loose/yellow")
        .translationKey("tfcreborn:item/sandstone/loose/yellow")
        .tag("tfcreborn:knapping/sandstone")
        .tag("tfc:any_knapping")
        .tag("tfc:rock_knapping");

    // Loose Green Sandstone
    event
        .create("tfcreborn:sandstone/loose/green")
        .texture("tfcreborn:item/sandstone/loose/green")
        .translationKey("tfcreborn:item/sandstone/loose/green")
        .tag("tfcreborn:knapping/sandstone")
        .tag("tfc:any_knapping")
        .tag("tfc:rock_knapping");

    // Loose Pink Sandstone
    event
        .create("tfcreborn:sandstone/loose/pink")
        .texture("tfcreborn:item/sandstone/loose/pink")
        .translationKey("tfcreborn:item/sandstone/loose/pink")
        .tag("tfcreborn:knapping/sandstone")
        .tag("tfc:any_knapping")
        .tag("tfc:rock_knapping");

    // Engine Core
    event
        .create("tfcreborn:engine_core")
        .texture("tfcreborn:item/engine_core")
        .translationKey("tfcreborn:item/engine_core");

    // Wooden Board
    event
        .create("tfcreborn:wooden_board")
        .texture("tfcreborn:item/wooden_board")
        .translationKey("tfcreborn:item/wooden_board");

    // Laser Core
    event
        .create("tfcreborn:laser_core")
        .texture("tfcreborn:item/laser_core")
        .translationKey("tfcreborn:item/laser_core");

    // Slag
    event
        .create("tfcreborn:slag")
        .texture("tfcreborn:item/slag")
        .translationKey("tfcreborn:item/slag")
        .tag("forge:slag");

    // Ender Pearl Powder
    event
        .create("tfcreborn:powder/ender")
        .texture("tfcreborn:item/powder/ender")
        .translationKey("tfcreborn:item/powder/ender")
        .tag("forge:dusts")
        .tag("forge:dusts/ender");

    // Concentrated Blasting Mixture
    event
        .create("tfcreborn:powder/concentrated_blasting_mixture")
        .texture("tfcreborn:item/powder/concentrated_blasting_mixture")
        .translationKey("tfcreborn:item/powder/concentrated_blasting_mixture")
        .tag("forge:dusts");

    // Nitrated Blasting Mixture
    event
        .create("tfcreborn:powder/nitrated_blasting_mixture")
        .texture("tfcreborn:item/powder/nitrated_blasting_mixture")
        .translationKey("tfcreborn:item/powder/nitrated_blasting_mixture")
        .tag("forge:dusts")
        .tag("tfc:usable_in_powder_keg");

    // Iron Spike Maul Head
    event
        .create("tfcreborn:metal/spike_maul_head/iron")
        .texture("tfcreborn:item/metal/spike_maul_head/iron")
        .translationKey("tfcreborn:item/metal/spike_maul_head/iron")
        .tag("tfc:metal_item/wrought_iron");

    // Steel Spike Maul Head
    event
        .create("tfcreborn:metal/spike_maul_head/steel")
        .texture("tfcreborn:item/metal/spike_maul_head/steel")
        .translationKey("tfcreborn:item/metal/spike_maul_head/steel")
        .tag("tfc:metal_item/steel");

    // Diamond Spike Maul Head
    event
        .create("tfcreborn:metal/spike_maul_head/diamond")
        .texture("tfcreborn:item/metal/spike_maul_head/diamond")
        .translationKey("tfcreborn:item/metal/spike_maul_head/diamond");

    // Unfinished Iron Crowbar
    event
        .create("tfcreborn:metal/unfinished_crowbar/iron")
        .texture("tfcreborn:item/metal/unfinished_crowbar/iron")
        .translationKey("tfcreborn:item/metal/unfinished_crowbar/iron")
        .tag("tfc:metal_item/wrought_iron");

    // Unfinished Steel Crowbar
    event
        .create("tfcreborn:metal/unfinished_crowbar/steel")
        .texture("tfcreborn:item/metal/unfinished_crowbar/steel")
        .translationKey("tfcreborn:item/metal/unfinished_crowbar/steel")
        .tag("tfc:metal_item/steel");

    // Unfinished Diamond Crowbar
    event
        .create("tfcreborn:metal/unfinished_crowbar/diamond")
        .texture("tfcreborn:item/metal/unfinished_crowbar/diamond")
        .translationKey("tfcreborn:item/metal/unfinished_crowbar/diamond");

    // Rough Gun Stock
    event
        .create("tfcreborn:rough_gun_stock")
        .texture("tfcreborn:item/rough_gun_stock")
        .translationKey("tfcreborn:item/rough_gun_stock");

    // Gun Stock
    event.create("tfcreborn:gun_stock").texture("tfcreborn:item/gun_stock").translationKey("tfcreborn:item/gun_stock");

    // Illegal Gun Parts
    event
        .create("tfcreborn:illegal_gun_parts")
        .texture("tfcreborn:item/illegal_gun_parts")
        .translationKey("tfcreborn:item/illegal_gun_parts");

    // Unfinished Engine Core
    event
        .create("tfcreborn:unfinished_engine_core")
        .texture("tfcreborn:item/unfinished_engine_core")
        .translationKey("tfcreborn:item/unfinished_engine_core");

    // Bronze Grafter Head
    event
        .create("tfcreborn:metal/grafter_head/bronze")
        .texture("tfcreborn:item/metal/grafter_head/bronze")
        .translationKey("tfcreborn:item/metal/grafter_head/bronze");

    // Pipette Tube
    event
        .create("tfcreborn:pipette_tube")
        .texture("tfcreborn:item/pipette_tube")
        .translationKey("tfcreborn:item/pipette_tube");

    // Capacitor Block
    event
        .create("tfcreborn:capacitor_block")
        .texture("tfcreborn:item/capacitor_block")
        .translationKey("tfcreborn:item/capacitor_block");

    // LV Capacitor Bank
    event
        .create("tfcreborn:lv_capacitor_bank")
        .texture("tfcreborn:item/lv_capacitor_bank")
        .translationKey("tfcreborn:item/lv_capacitor_bank");

    // MV Capacitor Bank
    event
        .create("tfcreborn:mv_capacitor_bank")
        .texture("tfcreborn:item/mv_capacitor_bank")
        .translationKey("tfcreborn:item/mv_capacitor_bank");

    // HV Capacitor Bank
    event
        .create("tfcreborn:hv_capacitor_bank")
        .texture("tfcreborn:item/hv_capacitor_bank")
        .translationKey("tfcreborn:item/hv_capacitor_bank");
});
