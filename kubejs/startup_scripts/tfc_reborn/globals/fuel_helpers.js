const FuelUtil = Java.loadClass('mods.railcraft.api.fuel.FuelUtil')
const FluidTags = Java.loadClass('net.minecraft.tags.FluidTags')
const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

/*
 * Registers a fluid tag as a valid fuel for Railcraft's
 * Liquid Fueled Boiler.
 *
 * The fuel is also stored in global.railcraft_liquid_fuels
 * so custom JEI categories can display all registered
 * boiler fuels automatically.
 *
 * Intended to be called from StartupEvents.init.
 *
 * Example:
 *
 * global.addBoilerLiquidFuel('#forge:creosote', 100)
 * global.addBoilerLiquidFuel('#forge:biodiesel', 250)
 *
 * Parameters:
 *   tag  - Fluid tag to register (must start with '#')
 *   heat - Boiler heat value provided by the fuel
 */
global.addBoilerLiquidFuel = function(tag, heat) {
    global.railcraft_liquid_fuels[tag.split(':')[1]] = {
        tag: tag,
        heat: heat
    }

    FuelUtil.fuelManager().addFuel(
        FluidTags.create(new ResourceLocation(tag.substring(1))),
        heat
    )
}