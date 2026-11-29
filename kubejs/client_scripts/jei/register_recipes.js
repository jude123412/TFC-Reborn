JEIKubeJSEvents.registerRecipes(event => {

    // Autogenerate based on the global.railcraft_liquid_fuels
    for (let fuelName in global.railcraft_liquid_fuels) {
        let fuel = global.railcraft_liquid_fuels[fuelName]

        event.add('kubejs:railcraft_fluid_boiler', r => r
            .fluid('fuel', fuel.tag, 1000)
            .text('heat', `${fuel.heat} Heat`)
        )
    }

    // Creosote Oil
    event.add('kubejs:railcraft_fluid_boiler', r => r
        .fluid('fuel', '#forge:creosote', 4800)
        .text('heat', '4800 Heat')
    )
})