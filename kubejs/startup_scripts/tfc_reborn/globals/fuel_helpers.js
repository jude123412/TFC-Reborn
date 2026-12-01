const FuelUtil = Java.loadClass('mods.railcraft.api.fuel.FuelUtil')
const FluidTags = Java.loadClass('net.minecraft.tags.FluidTags')
const FuelManager = Java.loadClass('forestry.api.fuels.FuelManager')
const EngineBronzeFuel = Java.loadClass('forestry.api.fuels.EngineBronzeFuel')
const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

/*
 * Registers a fluid tag as a valid fuel for Railcraft's
 * Liquid Fueled Boiler.
 *
 * The fuel is also stored in global.railcraft_liquid_fuels
 * so custom JEI categories can display all registered
 * boiler fuels automatically.
 *
 * Intended to be called from StartupEvents.postInit.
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

/*
 * Registers a fluid as a valid fuel for Forestry's
 * Combustion Engine.
 *
 * The fuel is also stored in global.forestry_combustion_fuels
 * so custom JEI categories can display all registered
 * combustion engine fuels automatically.
 *
 * Intended to be called from StartupEvents.postInit.
 *
 * Example:
 *
 * global.addCombustionFuel(
 *     'immersiveengineering:creosote',
 *     40,
 *     400,
 *     2
 * )
 *
 * Parameters:
 *   fluid                 - Fluid ID
 *   powerPerCycle         - Energy produced each cycle (RF/t)
 *   burnDuration          - Number of cycles the fuel will burn
 *   dissipationMultiplier - Heat dissipation multiplier
 */
global.addCombustionFuel = function(fluid, powerPerCycle, burnDuration, dissipationMultiplier) {
    let name = fluid.split(':')[1]

    global.forestry_combustion_fuels[name] = {
        fluid: fluid,
        powerPerCycle: powerPerCycle,
        burnDuration: burnDuration,
        dissipationMultiplier: dissipationMultiplier
    }

    FuelManager.combustionEngineFuel.put(
        Fluid.of(fluid).fluid,
        new EngineBronzeFuel(
            Fluid.of(fluid).fluid,
            powerPerCycle,
            burnDuration,
            dissipationMultiplier
        )
    )
}