TFCEvents.data(event => {

    // Grafter
    event.itemHeat('forestry:grafter', 2.857, 570, 760)

    // Spectacles
    event.itemHeat('forestry:naturalist_helmet', 2.857 * 2.5, 570, 760)
})
ServerEvents.recipes(event => {
    const tfc = event.recipes.tfc

    // Recipe Removal
    event.remove({id: 'forestry:gear_tin'})
    event.remove({id: 'forestry:gear_copper'})
    event.remove({id: 'forestry:gear_iron'})
    event.remove({id: 'forestry:gear_bronze'})

    // Peat-Fired Engine
    event.remove({id: 'forestry:engine_peat'})
    event.shaped(
        Item.of('forestry:engine_peat'),
        [
            'WWW',
            ' C ',
            'GBG'
        ],
        {
            W: '#forge:plates/copper',
            C: 'kubejs:engine_core',
            G: 'kubejs:metal/gear/copper',
            B: 'buildcraftrobotics:redstone_board'
        }
    )

    // Biogas Engine
    event.remove({id: 'forestry:engine_biogas'})
    event.shaped(
        Item.of('forestry:engine_biogas'),
        [
            'WWW',
            ' C ',
            'GBG'
        ],
        {
            W: '#forge:plates/bronze',
            C: 'kubejs:engine_core',
            G: 'kubejs:metal/gear/bronze',
            B: 'buildcraftrobotics:redstone_board'
        }
    )

    // Clockwork Engine
    event.remove({id: 'forestry:engine_clockwork'})
    event.shaped(
        Item.of('forestry:engine_clockwork'),
        [
            'WWW',
            ' C ',
            'ABH'
        ],
        {
            W: '#forge:plates/gold',
            C: 'kubejs:engine_core',
            A: 'create_connected:kinetic_battery',
            H: 'create:hand_crank',
            B: 'buildcraftrobotics:redstone_board'
        }
    )

    // Combustion Engine
    event.remove({id: 'forestry:engine_combustion'})
    event.shaped(
        Item.of('forestry:engine_combustion'),
        [
            'WWW',
            ' C ',
            'GBG'
        ],
        {
            W: '#forge:plates/wrought_iron',
            C: 'kubejs:engine_core',
            G: 'kubejs:metal/gear/wrought_iron',
            B: 'buildcraftrobotics:redstone_board'
        }
    )

    // Solar Engine
    event.remove({id: 'forestry:engine_solar'})
    event.shaped(
        Item.of('forestry:engine_solar'),
        [
            'WWW',
            ' C ',
            'GBG'
        ],
        {
            W: '#forge:plates/tin',
            C: 'kubejs:engine_core',
            G: 'kubejs:metal/gear/tin',
            B: 'buildcraftrobotics:redstone_board'
        }
    )

    // Scoop
    event.remove({id: 'forestry:scoop'})
    event.shaped(
        Item.of('forestry:scoop'),
        [
            'SWS',
            'SSS',
            ' S '
        ],
        {
            S: '#forge:rods/wooden',
            W: '#tfc:high_quality_cloth'
        }
    )

    // Bee Smoker
    event.replaceInput(
        {id: 'forestry:smoker'},
        'minecraft:flint_and_steel',
        '#tfc:starts_fires_with_durability'
    )

    // Grafter
    event.remove({id: 'forestry:grafter'})
    event.shaped(
        Item.of('forestry:grafter'),
        [
            'H',
            'S'
        ],
        {
            H: 'kubejs:metal/grafter_head/bronze',
            S: '#forge:rods/wooden',
        }
    )
    tfc.heating('forestry:grafter', 950)
        .resultFluid(Fluid.of('tfc:metal/bronze', 100))
        .useDurability(true)

    // Spectacles
    event.remove({id: 'forestry:naturalist_helmet'})
    event.shaped(
        Item.of('forestry:naturalist_helmet'),
        [
            'PSP',
            'L L'
        ],
        {
            P: '#forge:plates/bronze',
            S: '#forge:rods/bronze',
            L: 'tfc:lens'
        }
    )
    tfc.heating('forestry:naturalist_helmet', 950)
        .resultFluid(Fluid.of('tfc:metal/bronze', 250))
        .useDurability(true)
})