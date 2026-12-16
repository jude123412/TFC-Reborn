ServerEvents.recipes(event => {
    const lychee = event.recipes.lychee
    const create = event.recipes.create
    const tfc = event.recipes.tfc

    // Recipe Removal
    event.remove({id: /create:cutting\/runtime_generated\/compat\/minecraft\/.*/})
    event.remove({id: /create:cutting\/compat\/immersiveengineering\/.*/})
    event.remove({id: /create:cutting\/runtime_generated\/compat\/botania\/.*/})
    event.remove({id: /tfc_debark:bark\/compat\/create\/.*/})
    event.remove({id: /tfc_debark:bark_powder\/compat\/milling\/.*/})
    event.remove({id: /tfc_debark:bark_powder\/.*/})
    event.remove({id: /tfc_debark:bark\/.*_log/})
    event.remove({id: /tfc_debark:bark\/.*_wood/})
    event.remove({id: /tfc:crafting\/wood\/.*_support/})
    event.remove({id: /tfc_lumberjack:support_from_log\/.*/})
    event.remove({id: /tfc_lumberjack:compat\/create\/cutting\/support\/.*_log/})
    event.remove({id: /tfc_lumberjack:compat\/create\/cutting\/support\/.*_wood/})
    event.remove({id: /tfc_lumberjack:compat\/immersiveengineering\/sawmill\/support\/.*_log/})
    event.remove({id: /tfc_lumberjack:compat\/immersiveengineering\/sawmill\/support\/.*_wood/})
    event.remove({id: /tfc:crafting\/wood\/.*_lumber_log/})
    event.remove({id: /tfc_lumberjack:compat\/create\/cutting\/lumber\/.*/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/button/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*_stripped_log/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/pressure_plate/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*_log/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/fence/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/door/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/stairs/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/loom/})
    event.remove({id: /tfc_lumberjack:compat\/immersiveengineering\/sawmill\/lumber\/.*/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/fence_gate/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/sign/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/boat/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/planks/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/tool_rack/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/bookshelf/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/slab/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/trapped_chest/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/sluice/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/lectern/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/trapdoor/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*_stripped_wood/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/log_fence/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/chest/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*\/barrel/})
    event.remove({id: /tfc_ie_addon:sawmill\/.*_wood/})

    for (const wood in global.integration_trees) {
        let t = global.integration_trees[wood]

        if (t.bark && t.bark_powder) {
            global.simpleCrushingRecipe(
                event, 
                t.bark, 
                t.bark_powder, 
                1, 
                1,
                [
                    {
                        item: 'tfcreborn:powder/wood',
                        chance: 0.11
                    }
                ]
            )
        }
        
        // Stripped Log/Wood
        if (t.log && t.wood && t.stripped_log && t.stripped_wood && t.bark) {
            lychee.block_interacting(
                '#minecraft:axes', 
                BlockPredicate.of(t.log)
            ).post([ 
                Post.drop_item(Item.of(t.bark)).withChance(0.5),
                Post.place(t.stripped_log),
                Post.damage_item(),
                Post.execute('playsound minecraft:item.axe.strip master @a ~ ~ ~ 0.8 1')
            ])
            lychee.block_interacting(
                '#minecraft:axes', 
                BlockPredicate.of(t.wood)
            ).post([ 
                Post.drop_item(Item.of(t.bark)).withChance(0.5),
                Post.place(t.stripped_wood),
                Post.damage_item(),
                Post.execute('playsound minecraft:item.axe.strip master @a ~ ~ ~ 0.8 1')
            ])
            lychee.block_interacting(
                '#tfc:saws', 
                BlockPredicate.of(t.log)
            ).post([ 
                Post.drop_item(Item.of(t.bark)).withChance(0.5),
                Post.place(t.stripped_log),
                Post.damage_item(),
                Post.execute('playsound minecraft:item.axe.strip master @a ~ ~ ~ 0.8 1')
            ])
            lychee.block_interacting(
                '#tfc:saws', 
                BlockPredicate.of(t.wood)
            ).post([ 
                Post.drop_item(Item.of(t.bark)).withChance(0.5),
                Post.place(t.stripped_wood),
                Post.damage_item(),
                Post.execute('playsound minecraft:item.axe.strip master @a ~ ~ ~ 0.8 1')
            ])
            create.cutting(
                [
                    t.stripped_log,
                    t.bark
                ],
                t.log
            )
            create.cutting(
                [
                    t.stripped_wood,
                    t.bark
                ],
                t.wood
            )
            event.custom({
                type: 'mekanism:sawing',
                input: {
                    ingredient: {
                        item: t.log
                    }
                },
                mainOutput: {
                    item: t.stripped_log
                },
                secondaryChance: 1.0,
                secondaryOutput: {
                    item: t.bark
                }
            })
            event.custom({
                type: 'mekanism:sawing',
                input: {
                    ingredient: {
                        item: t.wood
                    }
                },
                mainOutput: {
                    item: t.stripped_wood
                },
                secondaryChance: 1.0,
                secondaryOutput: {
                    item: t.bark
                }
            })
        }

        // Support
        if (t.log && t.wood && t.stripped_log && t.stripped_wood && t.support && t.bark) {
            lychee.block_interacting(
                '#minecraft:axes', 
                BlockPredicate.of(t.stripped_log)
            ).post([ 
                Post.drop_item(Item.of(t.support, 2)),
                Post.place('minecraft:air'),
                Post.damage_item()
            ])
            lychee.block_interacting(
                '#minecraft:axes', 
                BlockPredicate.of(t.stripped_wood)
            ).post([ 
                Post.drop_item(Item.of(t.support, 2)),
                Post.place('minecraft:air'),
                Post.damage_item()
            ])
            create.cutting(
                [
                    Item.of(t.support, 3),
                    'tfcreborn:powder/wood'
                ],
                t.stripped_log
            )
            create.cutting(
                [
                    Item.of(t.support, 3),
                    'tfcreborn:powder/wood'
                ],
                t.stripped_wood
            )
            event.custom({
                type: 'immersiveengineering:sawmill',
                secondaries: [
                    {
                        output: {
                            item: t.bark
                        },
                        stripping: true
                    },
                    {
                        output: {
                            item: 'tfcreborn:powder/wood'
                        },
                        stripping: false
                    }
                ],
                result: {
                    item: t.support,
                    count: 4
                },
                energy: 1600,
                input: [
                    {
                        item: t.log
                    }
                ],
                stripped: {
                    item: t.stripped_log
                }
            })
            event.custom({
                type: 'immersiveengineering:sawmill',
                secondaries: [
                    {
                        output: {
                            item: t.bark
                        },
                        stripping: true
                    },
                    {
                        output: {
                            item: 'tfcreborn:powder/wood'
                        },
                        stripping: false
                    }
                ],
                result: {
                    item: t.support,
                    count: 4
                },
                energy: 1600,
                input: [
                    {
                        item: t.wood
                    }
                ],
                stripped: {
                    item: t.stripped_wood
                }
            })
            event.custom({
                type: 'mekanism:sawing',
                input: {
                    ingredient: {
                        item: t.stripped_log
                    }
                },
                mainOutput: {
                    item: t.support,
                    count: 5
                },
                secondaryChance: 1.0,
                secondaryOutput: {
                    item: 'tfcreborn:powder/wood'
                }
            })
            event.custom({
                type: 'mekanism:sawing',
                input: {
                    ingredient: {
                        item: t.stripped_wood
                    }
                },
                mainOutput: {
                    item: t.support,
                    count: 5
                },
                secondaryChance: 1.0,
                secondaryOutput: {
                    item: 'tfcreborn:powder/wood'
                }
            })
        }

        // Lumber
        if (t.stripped_log && t.stripped_wood && t.support && t.bark) {
            lychee.block_interacting(
                '#tfc:saws', 
                BlockPredicate.of(t.stripped_log)
            ).post([ 
                Post.drop_item(Item.of(t.lumber, 4)),
                Post.drop_item(Item.of('tfcreborn:powder/wood')),
                Post.place('minecraft:air'),
                Post.damage_item()
            ])
            lychee.block_interacting(
                '#tfc:saws', 
                BlockPredicate.of(t.stripped_wood)
            ).post([ 
                Post.drop_item(Item.of(t.lumber, 4)),
                Post.drop_item(Item.of('tfcreborn:powder/wood')),
                Post.place('minecraft:air'),
                Post.damage_item()
            ])
            create.cutting(
                [
                    Item.of(t.lumber, 4),
                    'tfcreborn:powder/wood'
                ],
                t.support
            )
            event.custom({
                type: 'immersiveengineering:sawmill',
                secondaries: [
                    {
                        output: {
                            item: 'tfcreborn:powder/wood'
                        },
                        stripping: false
                    }
                ],
                result: {
                    item: t.lumber,
                    count: 4
                },
                energy: 1600,
                input: [
                    {
                        item: t.support
                    }
                ]
            })
            event.custom({
                type: 'mekanism:sawing',
                input: {
                    ingredient: {
                        item: t.support
                    }
                },
                mainOutput: {
                    item: t.lumber,
                    count: 4
                },
                secondaryChance: 1.0,
                secondaryOutput: {
                    item: 'tfcreborn:powder/wood'
                }
            })
        }

        if (t.lumber && t.planks && t.plank_recipe_id) {
            event.remove({id: t.plank_recipe_id})
            event.shaped(
                Item.of(t.planks), 
                [
                    'LL',
                    'LL'
                ],
                {
                    L: t.lumber
                }
            )
        }
    
        if (t.stairs && t.planks && t.stairs_recipe_id) {
            event.remove({id: t.stairs_recipe_id})
            event.shaped(
                Item.of(t.stairs, 8), 
                [
                    'P  ',
                    'PP ',
                    'PPP'
                ],
                {
                    P: t.planks
                }
            )
        }

        if (t.lumber && t.fence && t.planks && t.fence_recipe_id) {
            event.remove({id: t.fence_recipe_id})
            event.shaped(
                Item.of(t.fence, 8), 
                [
                    'PLP',
                    'PLP'
                ],
                {
                    P: t.planks,
                    L: t.lumber
                }
            )
        }

        if (t.lumber && t.fence_gate && t.planks && t.fence_gate_recipe_id) {
            event.remove({id: t.fence_gate_recipe_id})
            event.shaped(
                Item.of(t.fence_gate, 2), 
                [
                    'LPL',
                    'LPL'
                ],
                {
                    L: t.lumber,
                    P: t.planks
                }
            )
        }

        if (t.lumber && t.slab && t.stairs && t.planks) {
            event.shapeless(
                Item.of(t.lumber, 2),
                [
                    t.slab,
                    '#tfc:saws'
                ]
            ).damageIngredient('#tfc:saws')

            event.shapeless(
                Item.of(t.lumber, 3),
                [
                    t.stairs,
                    '#tfc:saws'
                ]
            ).damageIngredient('#tfc:saws')

            event.shapeless(
                Item.of(t.lumber, 4),
                [
                    t.planks,
                    '#tfc:saws'
                ]
            ).damageIngredient('#tfc:saws')
        }
    }
})

TFCEvents.data(event => {
    for (const wood in global.integration_trees) {
        let t = global.integration_trees[wood]

        if (t.generate_components) {
            event.support(t.support, 5, 5, 9)
        }
    }
})