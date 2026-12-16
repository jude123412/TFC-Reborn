TFCEvents.data(event => {

    // Ore Processing!!!
    for (const ore in global.ores) {
        let o = global.ores[ore]
        let m = global.metals[o.ore_metal]

        // Powder
        if (o.ore_powder && o.ore_metal && (o.ore_powder.startsWith('tfcreborn:') || o.ore_powder.startsWith('tfc_ie_addon:'))) {
            event.itemHeat(o.ore_powder, m.capacity / 4, m.work, m.weld)
        }

        // Pellets
        if (o.ore_pellet && o.ore_pellet.startsWith('tfcreborn:')) {
            event.itemHeat(o.ore_pellet, m.capacity / 2, m.work, m.weld)
            event.itemSize(o.ore_pellet, 'small', 'medium')
        }

        // Refined Powder
        if (o.ore_refined_powder && o.ore_refined_powder.startsWith('tfcreborn:')) {
            event.itemHeat(o.ore_refined_powder, m.capacity / 4, m.work, m.weld)
        }

        // Compressed Brick
        if (o.ore_compressed_powder && o.ore_compressed_powder.startsWith('tfcreborn:')) {
            event.itemHeat(o.ore_compressed_powder, m.capacity / 2, m.work, m.weld)
        }

        // Roasted Powder
        if (o.ore_roasted_powder && o.ore_roasted_powder.startsWith('tfcreborn:')) {
            event.itemHeat(o.ore_roasted_powder, m.capacity / 4, m.work, m.weld)
        }

        // Roasted Brick
        if (o.ore_roasted_brick && o.ore_roasted_brick.startsWith('tfcreborn:')) {
            event.itemHeat(o.ore_roasted_brick, m.capacity / 2, m.work, m.weld)
        }

        if (o.ore_sand && o.ore_sand.startsWith('tfcreborn:')) {
            event.itemHeat(o.ore_sand, m.capacity, m.work, m.weld)
        }
    }
})

ServerEvents.recipes(event => {

    // Recipe Removal
    event.remove({id: /tfc:quern\/.*/})
    event.remove({id: /tfc_ie_addon:quern\/.*/})
    event.remove({id: /tfc_ie_addon:crusher\/.*/})
    event.remove({id: /tfcoreprocessing:uncompress\/uncompress_refined.*/})
    event.remove({id: /tfcoreprocessing:uncompress\/uncompress_roasted.*/})
    event.remove({id: /tfcoreprocessing:compress\/compress_refined.*/})
    event.remove({id: /tfcoreprocessing:compress\/compress_roasted.*/})
    event.remove({id: /tfcoreprocessing:barrel\/slurry\/slurry_.*/})
    event.remove({id: /tfcoreprocessing:pot\/slurry\/slurry_.*/})
    event.remove({id: /tfcoreprocessing:pot\/slurry\/roast_.*/})
    event.remove({id: /tfcoreprocessing:heating\/powder\/.*/})
    event.remove({id: /tfcoreprocessing:heating\/refined\/.*/})
    event.remove({id: /tfcoreprocessing:heating\/compressed\/.*/})
    event.remove({id: /tfcoreprocessing:heating\/roasted\/.*/})
    event.remove({id: /tfcoreprocessing:heating\/roasted_brick\/.*/})
    event.remove({id: /artisanal:crafting\/cut_gem\/.*/})

    // Begin...
    for (const ore in global.ores) {
        let o = global.ores[ore]
        let m = global.metals[o.ore_metal]

        // Ore Powder Melting
        if (o.ore_powder && o.ore_metal) {
            event.custom({
                type: 'tfc:heating',
                ingredient: {
                    item: o.ore_powder
                },
                result_fluid: {
                    fluid: m.fluid,
                    amount: 5
                },
                temperature: m.melt
            })
        }

        // Primary Gem Processing
        if (o.ore_gem && o.ore_powder && o.ore_gem_primary_output_count) {
            // Gem Crushing
            global.simpleCrushingRecipe(
                event, 
                o.ore_gem, 
                o.ore_powder, 
                1, 
                o.ore_gem_primary_output_count,
                [
                    {
                        item: o.ore_secondary_powder,
                        chance: 0.11
                    }
                ]
            )
        }

        // Secondary Gem Processing
        if (o.gem_ore_piece && o.ore_cut_gem && o.ore_powder && o.ore_gem_primary_output_count) {
            // Cut Gem
            event.shapeless(
                Item.of(o.ore_cut_gem),
                [
                    o.gem_ore_piece,
                    '#create:sandpaper',
                    '#artisanal:magnifying_glasses'
                ]
            ).damageIngredient('#create:sandpaper')

            // Gem Sandpaper Polishing
            event.custom({
                'type': 'create:sandpaper_polishing',
                ingredients: [
                    {
                        item: o.gem_ore_piece
                    }
                ],
                results: [
                    {
                        item: o.ore_cut_gem
                    }
                ]
            })

            // Gem Crushing
            global.simpleCrushingRecipe(
                event, 
                o.ore_cut_gem, 
                o.ore_powder, 
                1, 
                o.ore_gem_primary_output_count,
                [
                    {
                        item: o.ore_secondary_powder,
                        chance: 0.11
                    }
                ]
            )
        }

        // Small Ore Piece
        if (o.small_ore_piece && o.ore_powder && o.ore_secondary_powder) {
            global.simpleCrushingRecipe(
                event,
                o.small_ore_piece,
                o.ore_powder,
                1,
                2,
                [
                    {
                        item: o.ore_secondary_powder,
                        chance: 0.11
                    }
                ]
            )
        }

        // Poor Ore Piece
        if (o.poor_ore_piece && o.ore_powder && o.ore_secondary_powder ) {
            global.simpleCrushingRecipe(
                event,
                o.poor_ore_piece,
                o.ore_powder,
                1,
                3,
                [
                    {
                        item: o.ore_secondary_powder,
                        chance: 0.11
                    }
                ]
            )
        }

        // Normal Ore Piece
        if (o.normal_ore_piece && o.ore_powder && o.ore_secondary_powder ) {
            global.simpleCrushingRecipe(
                event,
                o.normal_ore_piece,
                o.ore_powder,
                1,
                5,
                [
                    {
                        item: o.ore_secondary_powder,
                        chance: 0.11
                    }
                ]
            )
        }

        // Rich Ore Piece
        if (o.rich_ore_piece && o.ore_powder && o.ore_secondary_powder ) {
            global.simpleCrushingRecipe(
                event,
                o.rich_ore_piece,
                o.ore_powder,
                1,
                7,
                [
                    {
                        item: o.ore_secondary_powder,
                        chance: 0.11
                    }
                ]
            )
        }

        // Pellet Processing
        if (o.ore_pellet && m.ingot && o.ore_powder && o.ore_slurry ) {

            // Pellet
            event.shaped(Item.of(o.ore_pellet),
                [
                    'PP',
                    'PP'
                ],
                {
                    P: o.ore_powder
                }
            )

            // Uncompress Pellet
            event.shapeless(
                Item.of(o.ore_powder, 4),
                [
                    o.ore_pellet,
                    '#tfc:hammers'
                ]
            ).damageIngredient('#tfc:hammers')

            // Slurry
            event.custom({
                type: 'createdieselgenerators:bulk_fermenting',
                ingredients: [
                    {
                        fluidTag: 'tfc:any_fresh_water',
                        amount: 250
                    },
                    {
                        item: o.ore_powder
                    }
                ],
                processingTime: 600,
                results: [
                    {
                        fluid: o.ore_slurry,
                        amount: 250
                    }
                ]
            })

            // Pellet Heating
            event.custom({
                type: 'tfc:heating',
                ingredient: {
                    item: o.ore_pellet
                },
                result_fluid: {
                    fluid: m.fluid,
                    amount: 20
                },
                temperature: m.melt
            })
        }

        // Compressed Powder Processing
        if (o.ore_compressed_powder && m.ingot && o.ore_refined_powder && o.ore_slurry ) {

            // Compressed Powder
            event.shaped(Item.of(o.ore_compressed_powder),
                [
                    'PP',
                    'PP'
                ],
                {
                    P: o.ore_refined_powder
                }
            )

            // Uncompress Compressed Powder
            event.shapeless(
                Item.of(o.ore_refined_powder, 4),
                [
                    o.ore_compressed_powder,
                    '#tfc:hammers'
                ]
            ).damageIngredient('#tfc:hammers')

            // Slurry Evaporation
            event.custom({
                type: 'createdieselgenerators:basin_fermenting',
                ingredients: [
                    {
                        fluid: o.ore_slurry,
                        amount: 250
                    }
                ],
                heatRequirement: 'heated',
                processingTime: 600,
                results: [
                    {
                        item: o.ore_refined_powder
                    }
                ]
            })

            // Refined Powder Heating
            event.custom({
                type: 'tfc:heating',
                ingredient: {
                    item: o.ore_refined_powder
                },
                result_fluid: {
                    fluid: m.fluid,
                    amount: 10
                },
                temperature: m.melt
            })

            // Compressed Powder Heating
            event.custom({
                type: 'tfc:heating',
                ingredient: {
                    item: o.ore_compressed_powder
                },
                result_fluid: {
                    fluid: m.fluid,
                    amount: 40
                },
                temperature: m.melt
            })
        }

        // Roasted Brick Processing
        if (o.ore_roasted_brick && m.ingot && o.ore_roasted_powder && o.ore_refined_powder ) {

            // Roasted Brick
            event.shaped(Item.of(o.ore_roasted_brick),
                [
                    'PP',
                    'PP'
                ],
                {
                    P: o.ore_roasted_powder
                }
            )

            // Uncompress Roasted Brick
            event.shapeless(
                Item.of(o.ore_roasted_powder, 4),
                [
                    o.ore_roasted_brick,
                    '#tfc:hammers'
                ]
            ).damageIngredient('#tfc:hammers')

            // Refined Powder Roasting
            event.custom({
                type: 'createdieselgenerators:basin_fermenting',
                ingredients: [
                    {
                        item: o.ore_refined_powder
                    },
                    {
                        fluidTag: 'tfc:any_fresh_water',
                        amount: 20
                    }
                ],
                heatRequirement: 'heated',
                processingTime: 600,
                results: [
                    {
                        item: o.ore_roasted_powder
                    }
                ]
            })

            // Roasted Powder Heating
            event.custom({
                type: 'tfc:heating',
                ingredient: {
                    item: o.ore_roasted_powder
                },
                result_fluid: {
                    fluid: m.fluid,
                    amount: 15
                },
                temperature: m.melt
            })

            // Roasted Brick Heating
            event.custom({
                type: 'tfc:heating',
                ingredient: {
                    item: o.ore_roasted_brick
                },
                result_fluid: {
                    fluid: m.fluid,
                    amount: 60
                },
                temperature: m.melt
            })
        }

        // Ore Sand Processing
        if(o.ore_sand && o.ore_pellet && o.ore_compressed_powder && o.ore_roasted_brick && m.ingot ) {
            
            // Pellet -> Ore Sand
            event.shapeless(
                Item.of(o.ore_sand),
                [
                    `5x ${o.ore_pellet}`
                ]
            )

            // Compressed Powder -> Ore Sand
            event.shapeless(
                Item.of(o.ore_sand, 2),
                [
                    `5x ${o.ore_compressed_powder}`
                ]
            )

            // Roasted Brick -> Ore Sand
                event.shapeless(
                Item.of(o.ore_sand, 3),
                [
                    `5x ${o.ore_roasted_brick}`
                ]
            )

            // Ore Sand Blasting
            event.custom({
                type: 'immersiveengineering:blast_furnace',
                input: {
                    item: o.ore_sand
                },
                result: {
                    item: m.ingot
                },
                slag: {
                    item: 'tfcreborn:slag'
                },
                time: 1200
            })

            // Ore Sand Arc Melting
            event.custom({
                type: 'immersiveengineering:arc_furnace',
                energy: 51200,
                input: {
                    base_ingredient: {
                        item: o.ore_sand,
                    }
                },
                additives: [],
                results: [
                    {
                        base_ingredient: {
                            item: m.ingot
                        },
                        count: 1
                    }
                ],
                slag: {
                    item: 'tfcreborn:slag'
                },
                secondaries: [],
                time: 100
            })

            // Ore Sand Heating
            if (o.ore_sand.startsWith('tfcreborn:')) {
                event.custom({
                    type: 'tfc:heating',
                    ingredient: {
                        item: o.ore_sand
                    },
                    result_fluid: {
                        fluid: m.fluid,
                        amount: 100
                    },
                    temperature: m.melt
                })
            } 
        }
    }
})