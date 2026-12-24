StartupEvents.registry("item", (event) => {
    // Metal Press Mold Registry

    // IE Metal Press Mold: Brick
    event
        .create("tfcreborn:mold_brick")
        .texture("tfcreborn:item/metal_press/mold_brick")
        .translationKey("tfcreborn:item/mold_brick")
        .tag("tfc_ie_addon:molds");

    // IE Metal Press Mold: Brick
    event
        .create("tfcreborn:mold_pipe_frame")
        .texture("tfcreborn:item/metal_press/mold_pipe_frame")
        .translationKey("tfcreborn:item/mold_pipe_frame")
        .tag("tfc_ie_addon:molds");
});
