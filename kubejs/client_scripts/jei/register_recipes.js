JEIKubeJSEvents.registerRecipes(event => {

    // Creosote Oil
    event.add('kubejs:railcraft_fluid_boiler', r => r
        .fluid('fuel', '#forge:creosote', 4800)
        .text('heat', '4800 Heat')
    )
})