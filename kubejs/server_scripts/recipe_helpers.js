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
}