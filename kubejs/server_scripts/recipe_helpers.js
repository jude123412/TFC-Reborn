global.simpleCrushingRecipe = function(event, input, output, inputAmount, outputAmount) {

    let inputCount = inputAmount > 1 ? inputAmount : 1
    let outputCount = outputAmount > 1 ? outputAmount : 1
    let ingredient = input.startsWith('#') ? {
        tag: input.substring(1),
        count: inputCount
    } : {
        item: input,
        count: inputCount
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

    // Create Milling/Crushing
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

    // Railcraft Crushing
    event.custom({
        type: 'railcraft:crusher',
        ingredient: ingredient,
        outputs: [
            {
                probability: 1.00,
                result: {
                    item: output
                },
                count: outputCount
            }
        ]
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
        secondaries: []
    })
}