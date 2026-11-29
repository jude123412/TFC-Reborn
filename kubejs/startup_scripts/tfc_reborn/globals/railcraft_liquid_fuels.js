global.railcraft_liquid_fuels = {}

function addBoilerFuel(tag, heat) {
    let name = tag.split(':')[1]

    global.railcraft_liquid_fuels[name] = {
        tag: tag,
        heat: heat
    }
}

addBoilerFuel('#tfc:alcohols', 200)
addBoilerFuel('#forge:crude_oil', 400)
addBoilerFuel('#forge:petroleum_gas', 800)
addBoilerFuel('#forge:ethanol', 3200)
addBoilerFuel('#forge:gasoline', 6000)
addBoilerFuel('#forge:kerosene', 7000)
addBoilerFuel('#forge:diesel', 8000)
addBoilerFuel('#forge:biodiesel', 9000)
addBoilerFuel('#forge:ethene', 12000)