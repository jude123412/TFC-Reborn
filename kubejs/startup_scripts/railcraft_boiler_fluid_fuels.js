global.railcraft_boiler_fluid_fuels = {}

function addBoilerFuel(tag, heat) {
    let name = tag.split(':')[1]

    global.railcraft_boiler_fluid_fuels[name] = {
        tag: tag,
        heat: heat
    }
}

addBoilerFuel('#forge:crude_oil', 400)
addBoilerFuel('#forge:biodiesel', 8000)
addBoilerFuel('#forge:ethanol', 3200)

// This is the best I can do to
// add custom fluids to Railcrafts
// Liquid Fueled Boilers :D
StartupEvents.init(event => {
    const FuelUtil = Java.loadClass('mods.railcraft.api.fuel.FuelUtil')
    const FluidTags = Java.loadClass('net.minecraft.tags.FluidTags')
    const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

    const fuelManager = FuelUtil.fuelManager()

    for (let fuelName in global.railcraft_boiler_fluid_fuels) {
        let fuel = global.railcraft_boiler_fluid_fuels[fuelName]

        fuelManager.addFuel(
            FluidTags.create(new ResourceLocation(fuel.tag.substring(1))),
            fuel.heat
        )
    }
})
