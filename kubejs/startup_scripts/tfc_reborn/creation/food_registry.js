StartupEvents.registry("item", (event) => {
    // Stuffed Potato
    event
        .create("tfcreborn:food/stuffed_potato")
        .texture("tfcreborn:item/food/stuffed_potato")
        .translationKey("tfcreborn:item/food/stuffed_potato")
        .tag("tfc:foods")
        .tag("tfc:pig_food")
        .food((food) => {
            food.hunger(6);
            food.saturation(6);
        });
});
