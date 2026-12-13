/*
 * simpleCrushingRecipe(
 *     event,
 *     input,
 *     output,
 *     inputAmount,
 *     outputAmount,
 *     byproducts
 * )
 *
 * Generates:
 * - TFC Quern
 * - Create Milling
 * - Create Crushing
 * - Railcraft Crusher
 * - Immersive Engineering Crusher
 *
 * Input supports:
 * - Item IDs
 * - Tags (#namespace:tag)
 *
 * Byproducts:
 * [
 *     {
 *         item: 'mod:item',
 *         chance: 0.25,
 *         count: 1 // optional
 *     }
 * ]
 *
 * Chance scaling:
 * Create     = chance
 * Railcraft  = chance * 2
 * IE         = chance * 3
 *
 * Chance is capped at 1.00
 */
global.simpleCrushingRecipe = function(event, input, output, inputAmount, outputAmount, byproducts) {

    let inputCount = inputAmount > 1 ? inputAmount : 1
    let outputCount = outputAmount > 1 ? outputAmount : 1

    let ingredient = input.startsWith('#') ? {
        tag: input.substring(1),
        count: inputCount
    } : {
        item: input,
        count: inputCount
    }

    let createResults = [
        {
            item: output,
            count: outputCount
        },
    ]


    let railcraftOutputs = [
        {
            probability: 1.00,
            result: {
                item: output
            },
            count: outputCount
        }
    ]

    let ieSecondaries = []

    if (byproducts) {
        for (let byproduct of byproducts) {
            if (byproduct.item) {
                createResults.push({
                    item: byproduct.item,
                    chance: byproduct.chance,
                    count: byproduct.count || 1
                })

                railcraftOutputs.push({
                    probability: byproduct.chance * 2 > 1.00 ? 1.00 : byproduct.chance * 2,
                    result: {
                        item: byproduct.item,
                    },
                    count: byproduct.count || 1
                })

                ieSecondaries.push({
                    chance: byproduct.chance * 3 > 1.00 ? 1.00 : byproduct.chance * 3,
                    output: {
                        item: byproduct.item,
                        count: byproduct.count || 1
                    }
                })
            }
        }
    }

    // Quern
    event.custom({
        type: 'tfc:quern',
        ingredient: ingredient,
        result: {
            item: output,
            count: outputCount
        }
    })

    // Create Milling
    event.custom({
        type: 'create:milling',
        ingredients: [
            ingredient
        ],
        processingTime: 400,
        results: [
            {
                item: output,
                count: outputCount
            }
        ]
    })

    // Create Crushing
    if (byproducts) {
        event.custom({
            type: 'create:crushing',
            ingredients: [
                ingredient
            ],
            processingTime: 400,
            results: createResults
        })
    }

    // Railcraft Crushing
    event.custom({
        type: 'railcraft:crusher',
        ingredient: ingredient,
        outputs: railcraftOutputs
    })

    // Immersive Engineering Crushing
    event.custom({
        type: 'immersiveengineering:crusher',
        energy: 6000,
        input: ingredient,
        result: {
            item: output,
            count: outputCount
        },
        secondaries: ieSecondaries
    })

    // Mekanism
    event.custom({
        type: 'mekanism:crushing',
        input: {
            ingredient: ingredient
        },
        output: {
            item: output,
            count: outputCount
        }
    })
}

/**
 * Creates standard brick crafting recipes.
 *
 * Removes conflicting recipes, then creates:
 * - A TFC shapeless recipe using a reusable brick mold.
 * - An IE Metal Press recipe for automation.
 *
 * Supports both item IDs and tags as inputs.
 *
 * Example:
 * global.simpleBrickRecipe(
 *     event,
 *     'forestry:refractory_wax',
 *     'forestry:brick_refractory_wax',
 *     [
 *         'forestry:refractory_wax_bricks_ash',
 *         'forestry:refractory_wax_bricks_sawdust'
 *     ]
 * )
 *
 * @param {Internal.RecipesEventJS} event Recipe event.
 * @param {string} input Item ID or tag (prefixed with '#').
 * @param {string} output Output brick item.
 * @param {string[]} toRemove Recipe IDs to remove before generating recipes.
 */
global.simpleBrickRecipe = function(event, input, output, toRemove) {

    // First Recipe Removal
    if (toRemove) {
        for (let recipe of toRemove) {
            event.remove({id: recipe})
        }
    }

    let ingredient = input.startsWith('#') ? {
        tag: input.substring(1)
    } : {
        item: input
    }

    // Crafting Table Recipe
    event.custom({
        type: 'tfc:damage_inputs_shapeless_crafting',
        recipe: {
            type: 'minecraft:crafting_shapeless',
            ingredients: [
                {
                    tag: 'artisanal:brick_molds'
                },
                ingredient,
                ingredient
            ],
            result: {
                item: output
            }
        }
    })

    // Immersive Engineering Metal Press Recipe
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 6400,
        input: {
            base_ingredient: ingredient,
        },
        mold: 'kubejs:mold_brick',
        result: {
            item: output,
        }
    })
}

/**
 * Creates matching Forestry and Vintage centrifuge recipes.
 *
 * Removes conflicting recipes, then creates:
 * - A Forestry centrifuge recipe.
 * - A Vintage centrifugation recipe.
 *
 * Supports both item IDs and tags as inputs.
 *
 * Example:
 * global.simpleCentrifugeRecipe(
 *  event,
 *  'forestry:bee_comb_sculken',
 *  [
 *      { item: 'forestry:beeswax', chance: 1.00 },
 *      { item: 'forestry:experience_drop', chance: 0.90 },
 *      { item: 'minecraft:sculk', chance: 0.30 },
 *      { item: 'minecraft:sculk_vein', chance: 0.20 }
 *  ],
 *  [
 *      'forestry:centrifuge/sculken_comb'
 *  ]
 * )
 *
 * @param {Internal.RecipesEventJS} event Recipe event.
 * @param {string} input Item ID or tag (prefixed with '#').
 * @param {object[]} outputs Output items with their associated chances.
 * @param {string[]} toRemove Recipe IDs to remove before generating recipes.
 */
global.simpeCentrifugeRecipe = function(event, input, outputs, toRemove) {

    // First Recipe Removal
    if (toRemove) {
        for (let recipe of toRemove) {
            event.remove({id: recipe})
        }
    }

    // Separate Tags
    let ingredient = input.startsWith('#') ? {
        tag: input.substring(1)
    } : {
        item: input
    }

    // Forestry Centrifuge
    event.custom({
        type: 'forestry:centrifuge',
        input: ingredient,
        products: outputs,
        time: 20
    })

    // Vintage Centrifuge
    event.custom({
        type: 'vintage:centrifugation',
        ingredients: [
            ingredient
        ],
        results: outputs
    })
}

/**
 * Creates standard plate processing recipes for supported mods.
 *
 * Generates matching plate recipes for:
 * - Create Pressing
 * - Railcraft Rolling Machine
 * - Immersive Engineering Metal Press
 * - Rosia Rolling Machine
 *
 * Accepts either an item ID or a tag (prefixed with '#') as input
 * and automatically converts it into the appropriate ingredient format
 * for each recipe type.
 */
global.simplePlateRecipe = function(event, input, output) {

    // Separate Tags
    let ingredient = input.startsWith('#') ? {
        tag: input.substring(1)
    } : {
        item: input
    }

    // Create Pressing
    event.custom({
        type: 'create:pressing',
        ingredients: [
            ingredient
        ],
        results: [
            {
                item: output
            }
        ]
    })

    // Railcraft Rolling
    event.custom({
        type: 'railcraft:rolling',
        key: {
            A: ingredient
        },
        pattern: [
            "AA"
        ],
        result: {
            count: 2,
            item: output
        }
    })

    // IE Metal Press
    event.custom({
        type: "immersiveengineering:metal_press",
        energy: 1600,
        input: {
            base_ingredient: ingredient
        },
        mold: "immersiveengineering:mold_plate",
        result: {
            item: output
        }
    })

    // Rosia Rolling Machine
    event.custom({
        type: 'rosia:rolling_machine',
        ingredients:[
            ingredient
        ],
        output: {
            item: output
        }
    })
}