JEIEvents.removeCategories((event) => {
    // Uncomment to view all categories from jei
    // under logs/kubejs/client.log
    // console.log(event.categoryIds)

    // Hidden Buildcraft Recipe Categories
    event.remove("buildcraftfactory:distillation");
    event.remove("buildcraftfactory:heat_exchange");
    event.remove("buildcraftenergy:combustion_fuel");

    // Hidded Railcraft Recipe Categories
    event.remove("railcraft:fluid_boiler");
    event.remove("railcraft:solid_boiler");
});
