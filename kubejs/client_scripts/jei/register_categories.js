JEIKubeJSEvents.registerCategories(event => {
    event.create('kubejs:railcraft_fluid_boiler', cat => cat
        .title(Text.of('Fluid Boiler Fuels'))
        .icon('railcraft:fluid_fueled_firebox')
        .size(90, 50)
        .inputTank('fuel', 4, 2, 16, 47, 1000)
        .flame(30, 18, 200)
        .text('heat', 28, 40)
        .catalyst('railcraft:fluid_fueled_firebox')
        .catalyst('railcraft:high_pressure_steam_boiler_tank')
        .catalyst('railcraft:low_pressure_steam_boiler_tank')
    )
})