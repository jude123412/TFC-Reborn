StartupEvents.postInit((event) => {
    // Railcraft Liquid Fuels
    global.addBoilerLiquidFuel("#tfc:alcohols", 200);
    global.addBoilerLiquidFuel("#forge:crude_oil", 400);
    global.addBoilerLiquidFuel("#forge:petroleum_gas", 800);
    global.addBoilerLiquidFuel("#forge:ethanol", 3200);
    global.addBoilerLiquidFuel("#forge:gasoline", 6000);
    global.addBoilerLiquidFuel("#forge:kerosene", 7000);
    global.addBoilerLiquidFuel("#forge:diesel", 8000);
    global.addBoilerLiquidFuel("#forge:biodiesel", 9000);
    global.addBoilerLiquidFuel("#forge:ethene", 12000);

    // Forestry Combustion Engine Fuels
    global.addCombustionFuel("immersiveengineering:creosote", 20, 400, 2);
});
