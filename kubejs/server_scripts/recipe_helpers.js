/**
 * Creates matching crushing recipes for multiple supported mods.
 *
 * Generates crushing recipes for:
 * - TFC Quern
 * - Create Milling
 * - Create Crushing (only when byproducts are provided)
 * - Railcraft Crusher
 * - Immersive Engineering Crusher
 *
 * Supports both item IDs and item tags as inputs, automatically converting
 * inputs beginning with "#" into tags.
 *
 * Input and output amounts default to 1 if a value less than 2 is provided.
 *
 * Supports optional byproducts with individual drop chances and quantities.
 * Byproducts are only generated for Create Crushing, Railcraft Crusher,
 * and Immersive Engineering Crusher.
 *
 * Byproduct chance scaling:
 * - Create Crushing: Original chance (1x)
 * - Railcraft Crusher: Double chance (2x)
 * - Immersive Engineering Crusher: Triple chance (3x)
 *
 * All scaled probabilities are capped at 100% (1.0).
 *
 * Processing requirements:
 * - Create Milling: 400 ticks
 * - Create Crushing: 400 ticks
 * - Immersive Engineering Crusher: 6000 energy
 *
 * @param {Object} event - The KubeJS recipe event.
 * @param {string} input - The input item ID or tag (prefix tags with "#").
 * @param {string} output - The primary output item ID.
 * @param {number} inputAmount - The number of input items required (minimum 1).
 * @param {number} outputAmount - The number of primary output items (minimum 1).
 * @param {Array<{item: string, chance: number, count?: number}>} byproducts - Optional secondary outputs with drop chances and quantities.
 *
 * @example
 * global.simpleCrushingRecipe(event, "#forge:ores/iron", "minecraft:raw_iron", 1, 2, [
 *     { item: "minecraft:flint", chance: 0.25, count: 1 },
 *     { item: "minecraft:gravel", chance: 0.10, count: 2 }
 * ]);
 */
global.simpleCrushingRecipe = function (event, input, output, inputAmount, outputAmount, byproducts) {
    let inputCount = inputAmount > 1 ? inputAmount : 1;
    let outputCount = outputAmount > 1 ? outputAmount : 1;

    let ingredient = input.startsWith("#")
        ? {
              tag: input.substring(1),
              count: inputCount
          }
        : {
              item: input,
              count: inputCount
          };

    let createResults = [
        {
            item: output,
            count: outputCount
        }
    ];

    let railcraftOutputs = [
        {
            probability: 1.0,
            result: {
                item: output
            },
            count: outputCount
        }
    ];

    let ieSecondaries = [];

    if (byproducts) {
        for (let byproduct of byproducts) {
            if (byproduct.item) {
                createResults.push({
                    item: byproduct.item,
                    chance: byproduct.chance,
                    count: byproduct.count || 1
                });

                railcraftOutputs.push({
                    probability: byproduct.chance * 2 > 1.0 ? 1.0 : byproduct.chance * 2,
                    result: {
                        item: byproduct.item
                    },
                    count: byproduct.count || 1
                });

                ieSecondaries.push({
                    chance: byproduct.chance * 3 > 1.0 ? 1.0 : byproduct.chance * 3,
                    output: {
                        item: byproduct.item,
                        count: byproduct.count || 1
                    }
                });
            }
        }
    }

    // Quern
    event.custom({
        type: "tfc:quern",
        ingredient: ingredient,
        result: {
            item: output,
            count: outputCount
        }
    });

    // Create Milling
    event.custom({
        type: "create:milling",
        ingredients: [ingredient],
        processingTime: 400,
        results: [
            {
                item: output,
                count: outputCount
            }
        ]
    });

    // Create Crushing
    if (byproducts) {
        event.custom({
            type: "create:crushing",
            ingredients: [ingredient],
            processingTime: 400,
            results: createResults
        });
    }

    // Railcraft Crushing
    event.custom({
        type: "railcraft:crusher",
        ingredient: ingredient,
        outputs: railcraftOutputs
    });

    // Immersive Engineering Crushing
    event.custom({
        type: "immersiveengineering:crusher",
        energy: 6000,
        input: ingredient,
        result: {
            item: output,
            count: outputCount
        },
        secondaries: ieSecondaries
    });
};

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
global.simpleBrickRecipe = function (event, input, output, toRemove) {
    // First Recipe Removal
    if (toRemove) {
        for (let recipe of toRemove) {
            event.remove({ id: recipe });
        }
    }

    let ingredient = input.startsWith("#")
        ? {
              tag: input.substring(1)
          }
        : {
              item: input
          };

    // Crafting Table Recipe
    event.custom({
        type: "tfc:damage_inputs_shapeless_crafting",
        recipe: {
            type: "minecraft:crafting_shapeless",
            ingredients: [
                {
                    tag: "artisanal:brick_molds"
                },
                ingredient,
                ingredient
            ],
            result: {
                item: output
            }
        }
    });

    // Immersive Engineering Metal Press Recipe
    event.custom({
        type: "immersiveengineering:metal_press",
        energy: 6400,
        input: {
            base_ingredient: ingredient
        },
        mold: "tfcreborn:mold_brick",
        result: {
            item: output
        }
    });
};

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
global.simpeCentrifugeRecipe = function (event, input, outputs, toRemove) {
    // First Recipe Removal
    if (toRemove) {
        for (let recipe of toRemove) {
            event.remove({ id: recipe });
        }
    }

    // Separate Tags
    let ingredient = input.startsWith("#")
        ? {
              tag: input.substring(1)
          }
        : {
              item: input
          };

    // Forestry Centrifuge
    event.custom({
        type: "forestry:centrifuge",
        input: ingredient,
        products: outputs,
        time: 20
    });

    // Vintage Centrifuge
    event.custom({
        type: "vintage:centrifugation",
        ingredients: [ingredient],
        results: outputs
    });
};

/**
 * Creates matching plate processing recipes for multiple supported mods.
 *
 * Generates plate recipes for:
 * - Create Pressing (1 input → 1 plate)
 * - Railcraft Rolling Machine (2 inputs → 2 plates)
 * - Immersive Engineering Metal Press (1 input → 1 plate)
 * - Rosia Rolling Machine (1 input → 1 plate)
 *
 * Supports both item IDs and item tags as inputs, automatically converting
 * inputs beginning with "#" into tags.
 *
 * Immersive Engineering requires a Plate Mold and consumes 1600 energy.
 *
 * @param {Object} event - The KubeJS recipe event.
 * @param {string} input - The input item ID or tag (prefix tags with "#").
 * @param {string} output - The output plate item ID.
 */
global.simplePlateRecipe = function (event, input, output) {
    // Separate Tags
    let ingredient = input.startsWith("#")
        ? {
              tag: input.substring(1)
          }
        : {
              item: input
          };

    // Create Pressing
    event.custom({
        type: "create:pressing",
        ingredients: [ingredient],
        results: [
            {
                item: output
            }
        ]
    });

    // Railcraft Rolling
    event.custom({
        type: "railcraft:rolling",
        key: {
            A: ingredient
        },
        pattern: ["AA"],
        result: {
            count: 2,
            item: output
        }
    });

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
    });

    // Rosia Rolling Machine
    event.custom({
        type: "rosia:rolling_machine",
        ingredients: [ingredient],
        output: {
            item: output
        }
    });
};

/**
 * Creates matching Coke Oven recipes for Railcraft and Immersive Engineering.
 *
 * Supports both item IDs and item tags as inputs, automatically converting
 * inputs beginning with "#" into tags.
 *
 * Railcraft's cooking time is multiplied by 4 to account for its different
 * processing speed, while Immersive Engineering uses the supplied duration.
 *
 * @param {Object} event - The KubeJS recipe event.
 * @param {string} input - The input item ID or tag (prefix tags with "#").
 * @param {string} output - The output item ID.
 * @param {number} creosoteAmount - The amount of creosote produced in mB.
 * @param {number} duration - The processing time in ticks for Immersive Engineering.
 * @param {number} outputAmount - The number of output items (minimum 1).
 */
global.simpleCokeOvenRecipe = function (event, input, output, creosoteAmount, duration, outputAmount) {
    // Separate Tags
    let ingredient = input.startsWith("#")
        ? {
              tag: input.substring(1)
          }
        : {
              item: input
          };

    // Calculate Output Count
    let outputCount = outputAmount > 1 ? outputAmount : 1;

    // Railcraft
    event.custom({
        type: "railcraft:coking",
        ingredient: ingredient,
        result: {
            item: output,
            count: outputCount
        },
        cookingTime: duration * 4,
        creosoteOutput: creosoteAmount,
        experience: 0.0
    });

    // Immersive Engineering
    event.custom({
        type: "immersiveengineering:coke_oven",
        input: ingredient,
        result: {
            item: output,
            count: outputCount
        },
        creosote: creosoteAmount,
        time: duration
    });
};
