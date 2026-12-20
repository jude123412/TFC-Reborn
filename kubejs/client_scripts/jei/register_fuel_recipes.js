const ForgeRegistries = Java.loadClass('net.minecraftforge.registries.ForgeRegistries')
const ForgeHooks = Java.loadClass('net.minecraftforge.common.ForgeHooks')
const ItemStack = Java.loadClass('net.minecraft.world.item.ItemStack')
const FuelUtil = Java.loadClass('mods.railcraft.api.fuel.FuelUtil')
const Fluids = Java.loadClass('net.minecraft.world.level.material.Fluids')

JEIKubeJSEvents.registerRecipes(event => {

    // Railcraft Reborn Liquid Fuel Category
    ForgeRegistries.FLUIDS.getValues()
        .stream()
        .filter(fluid => fluid != Fluids.EMPTY && fluid.defaultFluidState().isSource() && FuelUtil.fuelManager().getFuelValue(fluid) > 0)
        .forEach(fluid => {
            event.add('tfcreborn:railcraft_fluid_boiler', r => r
                .fluid('fuel', ForgeRegistries.FLUIDS.getKey(fluid).toString(), 1000)
                .text('heat', `${FuelUtil.fuelManager().getFuelValue(fluid)} Heat`)
            )
        })

    // Railcraft Reborn Solid Fuel Category
    ForgeRegistries.ITEMS.getValues()
        .stream()
        .filter(item => ForgeHooks.getBurnTime(new ItemStack(item), null) > 0)
        .forEach(item => {
            event.add('tfcreborn:railcraft_solid_boiler', r => r
                .slot('fuel', new ItemStack(item))
                .text('heat', `${ForgeHooks.getBurnTime(new ItemStack(item), null)} Heat`)
            )
        })
    
})