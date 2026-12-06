ServerEvents.recipes(event => {

    // Recipe Removal
    event.remove({id: 'firmalife:crafting/beehive_frame'})
    event.remove({id: 'firmalife:crafting/beehive'})

    // Vat
    event.remove({id: 'firmalife:crafting/vat'})
    event.shaped(
        Item.of('firmalife:vat'), 
        [
            'S S',
            'WSW'
        ],
        {
            S: '#forge:sheets/stainless_steel',
            W: 'forestry:beeswax'
        }
    )

    // Sealed Bricks
    event.remove({id: 'firmalife:crafting/sealed_bricks'})
    event.shapeless(
        Item.of('firmalife:sealed_bricks'), 
        [
            '#forge:stone_bricks',
            'forestry:beeswax'
        ]
    )

    // Oven Insulation
    event.remove({id: 'firmalife:crafting/oven_insulation'})
    event.shapeless(
        Item.of('firmalife:oven_insulation'), 
        [
            '#forge:plates/wrought_iron',
            'forestry:beeswax',
            'tfc:powder/flux'
        ]
    )

    // Bottle Label
    event.remove({id: 'firmalife:crafting/bottle_label'})
    event.shapeless(
        Item.of('firmalife:bottle_label'), 
        [
            '#forge:paper',
            '#tfc:knives',
            'forestry:beeswax'
        ]
    ).damageIngredient('#tfc:knives')

    // Candle
    event.remove({id: 'firmalife:crafting/bee_candle'})
    event.shapeless(
        Item.of('tfc:candle'), 
        [
            'forestry:beeswax',
            '#forge:string'
        ]
    )

    // Waxed Lumber
    event.remove({id: 'firmalife:crafting/treated_lumber'})
    event.shapeless(
        Item.of('firmalife:treated_lumber'), 
        [
            '#tfc:lumber',
            'forestry:beeswax'
        ]
    )

    // Raw Honey
    event.shaped(
        Item.of('firmalife:raw_honey'), 
        [
            'HH',
            'HH'
        ],
        {
            H: '#forestry:drop_honey'
        }
    )
})