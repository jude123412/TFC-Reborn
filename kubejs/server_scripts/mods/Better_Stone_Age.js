ServerEvents.recipes(event => {

    // Recipe Removal
    event.remove({id: 'bsa:anvil/food/coarse_barley_flour'})
    event.remove({id: 'bsa:anvil/food/coarse_maize_flour'})
    event.remove({id: 'bsa:anvil/food/coarse_oat_flour'})
    event.remove({id: 'bsa:anvil/food/coarse_rice_flour'})
    event.remove({id: 'bsa:anvil/food/coarse_rye_flour'})
    event.remove({id: 'bsa:anvil/food/coarse_wheat_flour'})
    
    // Coarse Barley Flour
    event.custom({
        type: 'tfc:quern',
        ingredient: {
            type: 'tfc:not_rotten',
            ingredient: {
                item: 'tfc:food/barley_grain'
            },
        },
        result: {
            stack: {
                item: 'bsa:food/coarse_barley_flour'
            }
        },
        modifiers: [
            'tfc:copy_food'
        ]
    })

    // Coarse Maize Flour
    event.custom({
        type: 'tfc:quern',
        ingredient: {
            type: 'tfc:not_rotten',
            ingredient: {
                item: 'tfc:food/maize_grain'
            },
        },
        result: {
            stack: {
                item: 'bsa:food/coarse_maize_flour'
            }
        },
        modifiers: [
            'tfc:copy_food'
        ]
    })

    // Coarse Oat Flour
    event.custom({
        type: 'tfc:quern',
        ingredient: {
            type: 'tfc:not_rotten',
            ingredient: {
                item: 'tfc:food/oat_grain'
            },
        },
        result: {
            stack: {
                item: 'bsa:food/coarse_oat_flour'
            }
        },
        modifiers: [
            'tfc:copy_food'
        ]
    })

    // Coarse Rice Flour
    event.custom({
        type: 'tfc:quern',
        ingredient: {
            type: 'tfc:not_rotten',
            ingredient: {
                item: 'tfc:food/rice_grain'
            },
        },
        result: {
            stack: {
                item: 'bsa:food/coarse_rice_flour'
            }
        },
        modifiers: [
            'tfc:copy_food'
        ]
    })

    // Coarse Rye Flour
    event.custom({
        type: 'tfc:quern',
        ingredient: {
            type: 'tfc:not_rotten',
            ingredient: {
                item: 'tfc:food/rye_grain'
            },
        },
        result: {
            stack: {
                item: 'bsa:food/coarse_rye_flour'
            }
        },
        modifiers: [
            'tfc:copy_food'
        ]
    })

    // Coarse Wheat Flour
    event.custom({
        type: 'tfc:quern',
        ingredient: {
            type: 'tfc:not_rotten',
            ingredient: {
                item: 'tfc:food/wheat_grain'
            },
        },
        result: {
            stack: {
                item: 'bsa:food/coarse_wheat_flour'
            }
        },
        modifiers: [
            'tfc:copy_food'
        ]
    })
})