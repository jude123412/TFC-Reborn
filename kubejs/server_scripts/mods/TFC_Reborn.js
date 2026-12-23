TFCEvents.data(event => {
    
    // Loose Andesite Rock
    event.itemHeat('tfc:rock/loose/andesite', 2.857, 900, 1100)

    // Fluxstone
    event.itemHeat('#tfc:fluxstone', 2.857, null, null)

    // Left Elytra Wing
    event.itemHeat('tfcreborn:elytra/left_wing', 8.332, 910, 1200)

    // Right Elytra Wing
    event.itemHeat('tfcreborn:elytra/right_wing', 8.332, 910, 1200)

    // Unfired Refractory Ceramics
    event.itemHeat('tfcreborn:ceramic/unfired_refractory_brick', 0.8, null, null)

    // Unfired Ceramics
    event.itemHeat('tfcreborn:ceramic/unfired_ceramic_insulator', 2.332, null, null)
    event.itemHeat('tfcreborn:ceramic/unfired_ceramic_plate', 2.332, null, null)

    // Pipe Frame
    event.itemHeat('tfcreborn:pipe_frame/cobblestone', 2.857, null, null)
    event.itemHeat('tfcreborn:pipe_frame/iron', 2.857 * 2, 921, 1228)
    event.itemHeat('tfcreborn:pipe_frame/gold', 1.667 * 2, 636, 848)
    event.itemSize('tfcreborn:pipe_frame/wood', 'large', 'light')
    event.itemSize('tfcreborn:pipe_frame/cobblestone', 'large', 'light')
    event.itemSize('tfcreborn:pipe_frame/stone', 'large', 'light')
    event.itemSize('tfcreborn:pipe_frame/quartz', 'large', 'light')
    event.itemSize('tfcreborn:pipe_frame/iron', 'large', 'light')
    event.itemSize('tfcreborn:pipe_frame/gold', 'large', 'light')
    event.itemSize('tfcreborn:pipe_frame/clay', 'large', 'light')
    event.itemSize('tfcreborn:pipe_frame/sandstone', 'large', 'light')
    event.itemSize('tfcreborn:pipe_frame/obsidian', 'large', 'light')
    event.itemSize('tfcreborn:pipe_frame/diamond', 'large', 'light')
    event.itemSize('tfcreborn:pipe_frame/lapis', 'large', 'light')
    event.itemSize('tfcreborn:pipe_frame/emerald', 'large', 'light')

    // Unfinished Crowbars
    event.itemHeat('tfcreborn:metal/unfinished_crowbar/iron', 2.857 * 2, 921, 1228)
    event.itemHeat('tfcreborn:metal/unfinished_crowbar/steel', 2.857 * 2, 924, 1232)
    event.itemHeat('tfcreborn:metal/unfinished_crowbar/diamond', 2.857 * 2, 924, 1232)

    // Spike Maul Heads
    event.itemHeat('tfcreborn:metal/spike_maul_head/iron', 2.857 * 2, 921, 1228)
    event.itemHeat('tfcreborn:metal/spike_maul_head/steel', 2.857 * 2, 924, 1232)
    event.itemHeat('tfcreborn:metal/spike_maul_head/diamond', 2.857 * 2, 924, 1232)

    // Bronze Grafter Head
    event.itemHeat('tfcreborn:metal/grafter_head/bronze', 2.857, 570, 760)
    event.itemSize('tfcreborn:metal/grafter_head/bronze', 'small', 'light')

    // Quicklime
    event.itemSize('tfcreborn:quicklime', 'small', 'light')

    // Engine Core
    event.itemSize('tfcreborn:engine_core', 'large', 'heavy')

    // Laser Core
    event.itemSize('tfcreborn:laser_core', 'large', 'heavy')

    // Wood Board
    event.itemSize('tfcreborn:wooden_board', 'small', 'medium')

    // Unfinished Engine Core
    event.itemSize('tfcreborn:unfinished_engine_core', 'normal', 'heavy')

    // Coal Coke
    event.fuel('tfcreborn:coal_coke', 1550, 2200, null)

    // Block of Coal Coke
    event.fuel('tfcreborn:coal_coke_block', 1550, 19800, null)

    // Refractory Clay Knapping
    event.knappingType(
        'tfcreborn:refractory_clay',
        5,
        5,
        'tfc:item.knapping.clay',
        true,
        true,
        false,
        'tfcreborn:refractory_clay',
        'tfcreborn:refractory_clay'
    )

    // TFC Foods
    // Stuffed Potato
    event.itemSize('tfcreborn:food/stuffed_potato', 'small', 'light')
    event.foodItem('tfcreborn:food/stuffed_potato', food => {
        food.type('dynamic')
    })
})

ServerEvents.recipes(event => {
    const tfc = event.recipes.tfc
    const mekanism = event.recipes.mekanism
    const create = event.recipes.create

    // Andesite Alloy
    tfc.alloy(
        'tfcreborn:andesite_alloy',
        [
            TFC.alloyPart('tfcreborn:andesite', 0.95, 0.99),
            TFC.alloyPart('tfc:cast_iron', 0.01, 0.05)
        ]
    )
    tfc.alloy(
        'tfcreborn:andesite_alloy',
        [
            TFC.alloyPart('tfcreborn:andesite', 0.95, 0.99),
            TFC.alloyPart('tfc:zinc', 0.01, 0.05)
        ]
    )

    // Obsidian Powder
    global.simpleCrushingRecipe(
        event,
        '#forge:obsidian',
        'railcraft:crushed_obsidian',
        1,
        1,
        [
            {
                item: 'tfcreborn:powder/obsidian',
                chance: 0.25
            }
        ]
    )
    global.simpleCrushingRecipe(
        event,
        'railcraft:crushed_obsidian',
        'tfcreborn:powder/obsidian',
        1,
        1,
        [
            {
                item: 'tfcreborn:powder/obsidian',
                chance: 0.25
            }
        ]
    )

    // Block of Coal Coke
    event.shapeless('tfcreborn:coal_coke_block', [
        '9x #forge:coal_coke'
    ])

    // Iron Sawblade
    tfc.anvil(
        TFC.itemStackProvider.of('tfcreborn:iron_sawblade'),
        '#forge:gears/wrought_iron',
        [
            'punch_third_last',
            'hit_second_last',
            'upset_last'
        ]
    ).tier(3)

    // Left Elytra Wing
    tfc.anvil(
        TFC.itemStackProvider.of('tfcreborn:elytra/left_wing'),
        '#forge:double_sheets/invar',
        [
            'bend_third_last',
            'punch_any',
            'hit_any'
        ]
    ).tier(3)
    tfc.heating('tfcreborn:elytra/left_wing', 1535).resultFluid(Fluid.of('rosia:invar_fluid', 400))

    // Right Elytra Wing
    tfc.anvil(
        TFC.itemStackProvider.of('tfcreborn:elytra/right_wing'),
        '#forge:double_sheets/invar',
        [
            'bend_third_last',
            'punch_any',
            'hit_any'
        ]
    ).tier(3)
    tfc.heating('tfcreborn:elytra/right_wing', 1535).resultFluid(Fluid.of('rosia:invar_fluid', 400))


    // Refractory Clay
    event.shaped(
        Item.of('tfcreborn:refractory_clay'), 
        [
            'SCS',
            'DBD',
            'SCS'
        ],
        {
            S: '#minecraft:sand',
            C: '#forge:dusts/charcoal',
            D: '#tfc:fireclay/alumina',
            B: '#forge:clay'
        }
    )

    // Refractory Clay Block
    event.shaped(
        Item.of('tfcreborn:refractory_clay_block'), 
        [
            'CC',
            'CC'
        ],
        {
            C: 'tfcreborn:refractory_clay'
        }
    )

    // Unfired Refractory Brick
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'tfcreborn:refractory_clay',
        pattern: [
            'XXXXX',
            '     ',
            'XXXXX',
            '     ',
            'XXXXX'
        ],
        result: {
            item: 'tfcreborn:ceramic/unfired_refractory_brick',
            count: 3
        }
    })
    global.simpleBrickRecipe(
        event,
        'tfcreborn:refractory_clay',
        'tfcreborn:ceramic/unfired_refractory_brick'
    )

    // Refractory Brick
    event.custom({
        type: 'tfc:heating',
        ingredient: {
            item: 'tfcreborn:ceramic/unfired_refractory_brick'
        },
        result_item: {
            item: 'tfcreborn:ceramic/refractory_brick'
        },
        temperature: 1399
    })

    // Refractory Bricks
    event.shaped(
        Item.of('tfcreborn:refractory_bricks', 2), 
        [
            'BMB',
            'MBM',
            'BMB'
        ],
        {
            B: 'tfcreborn:ceramic/refractory_brick',
            M: 'tfc:mortar'
        }
    )
    event.shaped(
        Item.of('tfcreborn:refractory_bricks', 4), 
        [
            'BMB',
            'MFM',
            'BMB'
        ],
        {
            B: 'tfcreborn:ceramic/refractory_brick',
            M: 'tfc:mortar',
            F: 'tfc:ceramic/fire_brick'
        }
    )

    // Steel Reinforced Refractory Bricks
    event.shapeless(
        Item.of('tfcreborn:steel_reinforced_refractory_bricks'),
        [
            '#forge:double_sheets/steel',
            '#forge:plates/black_steel',
            'tfcreborn:refractory_bricks',
            '#tfc:hammers'
        ]
    ).damageIngredient('#tfc:hammers')

    // Unfired Ceramic Insulator
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'tfc:clay',
        pattern: [
            ' XXX ',
            'XXXXX',
            ' XXX ',
            'XXXXX',
            ' XXX '
        ],
        result: {
            item: 'tfcreborn:ceramic/unfired_ceramic_insulator'
        }
    })

    // Ceramic Insulator
    event.custom({
        type: 'tfc:heating',
        ingredient: {
            item: 'tfcreborn:ceramic/unfired_ceramic_insulator'
        },
        result_item: {
            item: 'tfcreborn:ceramic/ceramic_insulator'
        },
        temperature: 1399
    })

    // Glass Insulator
    event.custom({
        type: 'tfc:glassworking',
        operations: [
            'iron',
            'stretch',
            'pinch',
            'stretch',
            'pinch',
            'saw'
        ],
        batch: {
            tag: 'tfc:glass_batches'
        },
        result: {
            item: 'tfcreborn:glass_insulator'
        }
    })

    // Quicklime
    event.custom({
        type: 'tfc:heating',
        ingredient: {
            tag: 'tfc:fluxstone'
        },
        result_item: {
            item: 'tfcreborn:quicklime'
        },
        temperature: 900
    })

    // Wooden Pipe Frame
    event.shaped(
        Item.of('tfcreborn:pipe_frame/wood', 8), 
        [
            'L L',
            ' P ',
            'L L'
        ],
        {
            L: '#tfc:lumber',
            P: '#minecraft:planks'
        }
    )
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 1600,
        input: {
            'base_ingredient': {
                tag: 'minecraft:logs'
            }
        },
        mold: 'tfcreborn:mold_pipe_frame',
        result: {
            item: 'tfcreborn:pipe_frame/wood',
            count: 8
        }
    })

    // Cobblestone Pipe Frame
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'tfc:rock',
        outside_slot_required: false,
        pattern: [
            ' X X ',
            'XXXXX',
            ' X X ',
            'XXXXX',
            ' X X '
        ],
        ingredient: {
            tag: 'bsa:rock/loose'
        },
        result: {
            item: 'tfcreborn:pipe_frame/cobblestone',
            count: 8
        }
    })
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 1600,
        input: {
            'base_ingredient': {
                tag: 'bsa:rock/loose'
            }
        },
        mold: 'tfcreborn:mold_pipe_frame',
        result: {
            item: 'tfcreborn:pipe_frame/cobblestone',
            count: 8
        }
    })

    // Stone Pipe Frame
    event.custom({
        type: 'tfc:heating',
        ingredient: {
            item: 'tfcreborn:pipe_frame/cobblestone'
        },
        result_item: {
            item: 'tfcreborn:pipe_frame/stone'
        },
        temperature: 1399
    })

    // Quartz Pipe Frame
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'tfc:rock',
        outside_slot_required: false,
        pattern: [
            ' X X ',
            'X X X',
            ' X X ',
            'X X X',
            ' X X '
        ],
        ingredient: {
            tag: 'tfcreborn:knapping/quartz'
        },
        result: {
            item: 'tfcreborn:pipe_frame/quartz',
            count: 8
        }
    })
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 1600,
        input: {
            'base_ingredient': {
                tag: 'tfcreborn:knapping/quartz'
            }
        },
        mold: 'tfcreborn:mold_pipe_frame',
        result: {
            item: 'tfcreborn:pipe_frame/quartz',
            count: 8
        }
    })

    // Iron Pipe Frame
    event.custom({
        type: 'tfc:anvil',
        input: {
            item: 'tfc:metal/double_ingot/wrought_iron'
        },
        result: {
            item: 'tfcreborn:pipe_frame/iron',
            count: 8
        },
        tier: 3,
        rules: [
            'draw_not_last',
            'bend_not_last',
            'hit_last'
        ],
        "apply_forging_bonus": false
    })
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 1600,
        input: {
            'base_ingredient': {
                tag: 'forge:double_ingots/wrought_iron'
            }
        },
        mold: 'tfcreborn:mold_pipe_frame',
        result: {
            item: 'tfcreborn:pipe_frame/iron',
            count: 8
        }
    })
    tfc.heating('tfcreborn:pipe_frame/iron', 1535)
        .resultFluid(Fluid.of('tfc:metal/cast_iron', 25))

    // Gold Pipe Frame
    event.custom({
        type: 'tfc:anvil',
        input: {
            item: 'tfc:metal/double_ingot/gold'
        },
        result: {
            item: 'tfcreborn:pipe_frame/gold',
            count: 8
        },
        tier: 1,
        rules: [
            'draw_not_last',
            'bend_not_last',
            'hit_last'
        ],
        "apply_forging_bonus": false
    })
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 1600,
        input: {
            'base_ingredient': {
                tag: 'forge:double_ingots/gold'
            }
        },
        mold: 'tfcreborn:mold_pipe_frame',
        result: {
            item: 'tfcreborn:pipe_frame/gold',
            count: 8
        }
    })
    tfc.heating('tfcreborn:pipe_frame/gold', 1060)
        .resultFluid(Fluid.of('tfc:metal/gold', 25))

    // Clay Pipe Frame
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'tfc:clay',
        pattern: [
            ' X X ',
            'XXXXX',
            ' X X ',
            'XXXXX',
            ' X X '
        ],
        result: {
            item: 'tfcreborn:pipe_frame/clay',
            count: 8
        }
    })
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 1600,
        input: {
            'base_ingredient': {
                tag: 'forge:storage_blocks/clay'
            }
        },
        mold: 'tfcreborn:mold_pipe_frame',
        result: {
            item: 'tfcreborn:pipe_frame/clay',
            count: 8
        }
    })

    // Sandstone Pipe Frame
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'tfc:rock',
        outside_slot_required: false,
        pattern: [
            ' X X ',
            'XXXXX',
            ' X X ',
            'XXXXX',
            ' X X '
        ],
        ingredient: {
            tag: 'tfcreborn:knapping/sandstone'
        },
        result: {
            item: 'tfcreborn:pipe_frame/sandstone',
            count: 8
        }
    })
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 1600,
        input: {
            'base_ingredient': {
                tag: 'tfcreborn:knapping/sandstone'
            }
        },
        mold: 'tfcreborn:mold_pipe_frame',
        result: {
            item: 'tfcreborn:pipe_frame/sandstone',
            count: 8
        }
    })

    // Obsidian Pipe Frame
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'tfc:rock',
        outside_slot_required: false,
        pattern: [
            ' X X ',
            'XXXXX',
            ' X X ',
            'XXXXX',
            ' X X '
        ],
        ingredient: {
            tag: 'bsa:knapping/obsidian'
        },
        result: {
            item: 'tfcreborn:pipe_frame/obsidian',
            count: 8
        }
    })
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 1600,
        input: {
            'base_ingredient': {
                tag: 'bsa:knapping/obsidian'
            }
        },
        mold: 'tfcreborn:mold_pipe_frame',
        result: {
            item: 'tfcreborn:pipe_frame/obsidian',
            count: 8
        }
    })

    // Diamond Pipe Frame
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'tfc:rock',
        outside_slot_required: false,
        pattern: [
            ' X X ',
            'XXXXX',
            ' X X ',
            'XXXXX',
            ' X X '
        ],
        ingredient: {
            tag: 'bsa:knapping/diamond'
        },
        result: {
            item: 'tfcreborn:pipe_frame/diamond',
            count: 8
        }
    })
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 1600,
        input: {
            'base_ingredient': {
                tag: 'bsa:knapping/diamond'
            }
        },
        mold: 'tfcreborn:mold_pipe_frame',
        result: {
            item: 'tfcreborn:pipe_frame/diamond',
            count: 8
        }
    })

    // Lapis Pipe Frame
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'tfc:rock',
        outside_slot_required: false,
        pattern: [
            ' X X ',
            'XXXXX',
            ' X X ',
            'XXXXX',
            ' X X '
        ],
        ingredient: {
            tag: 'tfcreborn:knapping/lapis'
        },
        result: {
            item: 'tfcreborn:pipe_frame/lapis',
            count: 8
        }
    })
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 1600,
        input: {
            'base_ingredient': {
                tag: 'tfcreborn:knapping/lapis'
            }
        },
        mold: 'tfcreborn:mold_pipe_frame',
        result: {
            item: 'tfcreborn:pipe_frame/lapis',
            count: 8
        }
    })

    // Emerald Pipe Frame
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'tfc:rock',
        outside_slot_required: false,
        pattern: [
            ' X X ',
            'XXXXX',
            ' X X ',
            'XXXXX',
            ' X X '
        ],
        ingredient: {
            tag: 'bsa:knapping/emerald'
        },
        result: {
            item: 'tfcreborn:pipe_frame/emerald',
            count: 8
        }
    })
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 1600,
        input: {
            'base_ingredient': {
                tag: 'bsa:knapping/emerald'
            }
        },
        mold: 'tfcreborn:mold_pipe_frame',
        result: {
            item: 'tfcreborn:pipe_frame/emerald',
            count: 8
        }
    })

    // Loose Brown Sandstone
    event.shapeless(
        Item.of('tfcreborn:sandstone/loose/brown', 4),
        [
            'tfc:raw_sandstone/brown'
        ]
    )

    // Loose White Sandstone
    event.shapeless(
        Item.of('tfcreborn:sandstone/loose/white', 4),
        [
            'tfc:raw_sandstone/white'
        ]
    )

    // Loose Black Sandstone
    event.shapeless(
        Item.of('tfcreborn:sandstone/loose/black', 4),
        [
            'tfc:raw_sandstone/black'
        ]
    )

    // Loose Red Sandstone
    event.shapeless(
        Item.of('tfcreborn:sandstone/loose/red', 4),
        [
            'tfc:raw_sandstone/red'
        ]
    )

    // Loose Yellow Sandstone
    event.shapeless(
        Item.of('tfcreborn:sandstone/loose/yellow', 4),
        [
            'tfc:raw_sandstone/yellow'
        ]
    )

    // Loose Green Sandstone
    event.shapeless(
        Item.of('tfcreborn:sandstone/loose/green', 4),
        [
            'tfc:raw_sandstone/green'
        ]
    )

    // Loose Pink Sandstone
    event.shapeless(
        Item.of('tfcreborn:sandstone/loose/pink', 4),
        [
            'tfc:raw_sandstone/pink'
        ]
    )

    // Managlass Batch
    event.custom({
        type: 'botania:mana_infusion',
        input: {
            tag: 'tfc:glass_batches'
        },
        mana: 150,
        output: {
            item: 'tfcreborn:mana_glass_batch'
        }
    })

    // Alfglass Batch
    event.custom({
        type: 'botania:elven_trade',
        ingredients: [
            {
                item: 'tfcreborn:mana_glass_batch'
            }
        ],
        output: [
            {
                item: 'tfcreborn:alf_glass_batch'
            }
        ]
    })

    // Precision Machine Frame
    event.shaped(
        Item.of('tfcreborn:precision_machine_frame'), 
        [
            'SBS',
            'GPG',
            'SBS'
        ],
        {
            S: '#forge:sheets/wrought_iron',
            B: 'minecraft:piston',
            G: '#forge:gears/wrought_iron',
            P: 'create:precision_mechanism'
        }
    )

    // Unfinished Engine Core
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'tfc:rock',
        outside_slot_required: false,
        pattern: [
            ' XXX ',
            ' XXX ',
            ' XXX ',
            ' XXX ',
            ' XXX '
        ],
        ingredient: {
            tag: 'tfcreborn:knapping/lapis'
        },
        result: {
            item: 'tfcreborn:unfinished_engine_core'
        }
    })

    // Wooden Board
    event.shaped(
        Item.of('tfcreborn:wooden_board'), 
        [
            'LLL',
            'LLK'
        ],
        {
            L: '#tfc:lumber',
            K: '#tfc:knives'
        }
    )

    // Laser Core
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'tfc:rock',
        outside_slot_required: false,
        pattern: [
            ' XXX ',
            ' XXX ',
            ' XXX ',
            'XXXXX'
        ],
        ingredient: {
            tag: 'tfcreborn:knapping/lapis'
        },
        result: {
            item: 'tfcreborn:laser_core'
        }
    })

    // Ender Pearl Powder
    global.simpleCrushingRecipe(event, 'minecraft:ender_pearl', 'tfcreborn:powder/ender')

    // Iron Spike Maul head
    event.custom({
        type: 'tfc:anvil',
        input: {
            item: 'tfc:metal/double_ingot/wrought_iron'
        },
        result: {
            item: 'tfcreborn:metal/spike_maul_head/iron'
        },
        tier: 3,
        rules: [
            'upset_any',
            'upset_any'
        ],
        "apply_forging_bonus": false
    })
    tfc.heating('tfcreborn:metal/spike_maul_head/iron', 1535)
        .resultFluid(Fluid.of('tfc:metal/cast_iron', 200))

    // Steel Spike Maul head
    event.custom({
        type: 'tfc:anvil',
        input: {
            tag: 'forge:double_ingots/steel'
        },
        result: {
            item: 'tfcreborn:metal/spike_maul_head/steel'
        },
        tier: 4,
        rules: [
            'upset_any',
            'upset_any'
        ],
        "apply_forging_bonus": false
    })
    tfc.heating('tfcreborn:metal/spike_maul_head/steel', 1540)
        .resultFluid(Fluid.of('tfc:metal/steel', 200))

    // Diamond Spike Maul head
    event.custom({
        type: 'tfc:welding',
        first_input: {
            item: 'tfcreborn:metal/spike_maul_head/iron'
        },
        second_input: {
            tag: 'forge:dusts/diamond'
        },
        tier: 3,
        result: {
            item: 'tfcreborn:metal/spike_maul_head/diamond'
        }
    })
    tfc.heating('tfcreborn:metal/spike_maul_head/diamond', 1540)
        .resultFluid(Fluid.of('tfc:metal/unknown', 200))

    // Iron Unfinished Crowbar
    event.custom({
        type: 'tfc:anvil',
        input: {
            tag: 'forge:double_ingots/wrought_iron'
        },
        result: {
            item: 'tfcreborn:metal/unfinished_crowbar/iron'
        },
        tier: 3,
        rules: [
            'draw_third_last',
            'draw_second_last',
            'bend_last'
        ],
        "apply_forging_bonus": false
    })
    tfc.heating('tfcreborn:metal/unfinished_crowbar/iron', 1535)
        .resultFluid(Fluid.of('tfc:metal/cast_iron', 200))

    // Steel Unfinished Crowbar
    event.custom({
        type: 'tfc:anvil',
        input: {
            tag: 'forge:double_ingots/steel'
        },
        result: {
            item: 'tfcreborn:metal/unfinished_crowbar/steel'
        },
        tier: 4,
        rules: [
            'draw_third_last',
            'draw_second_last',
            'bend_last'
        ],
        "apply_forging_bonus": false
    })
    tfc.heating('tfcreborn:metal/unfinished_crowbar/steel', 1540)
        .resultFluid(Fluid.of('tfc:metal/steel', 200))

    // Diamond Unfinished Crowbar
    event.custom({
        type: 'tfc:welding',
        first_input: {
            item: 'tfcreborn:metal/unfinished_crowbar/iron'
        },
        second_input: {
            tag: 'forge:dusts/diamond'
        },
        tier: 3,
        result: {
            item: 'tfcreborn:metal/unfinished_crowbar/diamond'
        }
    })
    tfc.heating('tfcreborn:metal/unfinished_crowbar/diamond', 1540)
        .resultFluid(Fluid.of('tfc:metal/unknown', 200))
        
    // Nitrate Solution
    event.custom({
        type: 'tfc:barrel_instant',
        input_item: {
            ingredient: {
                tag: 'forge:dusts/saltpeter'
            }
        },
        input_fluid: {
            ingredient: {
                tag: 'tfc:any_fresh_water'
            },
            amount: 250
        },
        output_fluid: {
            fluid: 'tfcreborn:nitrate_solution',
            amount: 250
        }
    }).id('nitrate_solution')

    // Concentrated Blasting Mixture
    event.shapeless(
        Item.of('tfcreborn:powder/concentrated_blasting_mixture', 3), 
        [
            '#forge:gunpowder',
            '#forge:dusts/charcoal',
            '#forge:sand'
        ]
    )

    // Nitrated Blasting Mixture
    event.custom({
        type: 'tfc:barrel_sealed',
        input_item: {
            ingredient: {
                item: 'tfcreborn:powder/concentrated_blasting_mixture'
            }
        },
        input_fluid: {
            ingredient: {
                fluid: 'tfcreborn:nitrate_solution'
            },
            amount: 250
        },
        output_item: {
            item: 'tfcreborn:powder/nitrated_blasting_mixture'
        },
        duration: 16000
    }).id('nitrated_blasting_bixture')

    // Wrought Iron Reinforced Fire Bricks
    event.shapeless(
        Item.of('tfcreborn:iron_reinforced_fire_bricks'),
        [
            '#forge:double_sheets/wrought_iron',
            '#forge:plates/steel',
            'tfc:fire_bricks',
            '#tfc:hammers'
        ]
    ).damageIngredient('#tfc:hammers')

    // Steel Reinforced Fire Bricks
    event.shapeless(
        Item.of('tfcreborn:steel_reinforced_fire_bricks'),
        [
            '#forge:double_sheets/steel',
            '#forge:plates/black_steel',
            'tfcreborn:iron_reinforced_fire_bricks',
            '#tfc:hammers'
        ]
    ).damageIngredient('#tfc:hammers')

    // Slag Glass Batch
    event.shapeless(
        Item.of('tfcreborn:slag_glass_batch', 4),
        [
            '4x #forge:slag',
            '#tfc:glassworking_potash',
            '#forge:dusts/lime'
        ]
    )

    // Rough Gun Stock
    event.shaped(
        Item.of('tfcreborn:rough_gun_stock'), 
        [
            'LLL',
            'KLL'
        ],
        {
            L: '#tfc:lumber',
            K: '#tfc:knives'
        }
    )

    // Gun Stock
    event.custom({
        'type': 'create:sandpaper_polishing',
        ingredients: [
            {
                item: 'tfcreborn:rough_gun_stock'
            }
        ],
        results: [
            {
                item: 'tfcreborn:gun_stock'
            }
        ]
    })

    // Illegal Gun Parts
    event.custom({
        type: 'tfc:anvil',
        input: {
            tag: 'forge:sheets/wrought_iron'
        },
        result: {
            item: 'tfcreborn:illegal_gun_parts'
        },
        tier: 3,
        rules: [
            'draw_third_last',
            'punch_second_last',
            'bend_last'
        ],
        "apply_forging_bonus": false
    })

    // Sawdust
    global.simpleCrushingRecipe(event, 'tfc:stick_bundle', 'tfcreborn:powder/wood', 1, 2)
    global.simpleCrushingRecipe(event, 'tfc:stick_bunch', 'tfcreborn:powder/wood')
    global.simpleCrushingRecipe(event, '#tfc:wood_knapping', 'tfcreborn:powder/wood')

    // Unfinished Engine Core
    event.shaped(
        Item.of('tfcreborn:engine_core'), 
        [
            'E',
            'G',
            'P'
        ],
        {
            E: 'tfcreborn:unfinished_engine_core',
            G: '#forge:glass/colorless',
            P: 'minecraft:piston'
        }
    )

    // Bronze Grafter Head
    event.custom({
        type: 'tfc:anvil',
        input: {
            tag: 'forge:ingots/bronze'
        },
        result: {
            item: 'tfcreborn:metal/grafter_head/bronze'
        },
        tier: 2,
        rules: [
            'draw_third_last',
            'draw_second_last',
            'bend_last'
        ],
        "apply_forging_bonus": false
    })
    tfc.heating('tfcreborn:metal/grafter_head/bronze', 950)
        .resultFluid(Fluid.of('tfc:metal/bronze', 100))

    // Glass Insulator
    event.custom({
        type: 'tfc:glassworking',
        operations: [
            'blow',
            'pinch',
            'stretch',
            'saw'
        ],
        batch: {
            item: 'tfc:silica_glass_batch'
        },
        result: {
            item: 'tfcreborn:pipette_tube'
        }
    })

    // Metal Press Mold: Brick
    event.custom({
        type: 'immersiveengineering:blueprint',
        inputs: [
            {
                count: 3,
                base_ingredient: {
                    tag: 'forge:plates/steel'
                }
            },
            {
                item: 'immersiveengineering:wirecutter'
            }
        ],
        category: 'molds',
        result: {
            item: 'tfcreborn:mold_brick'
        }
    })

    // Metal Press Mold: Pipe Frame
    event.custom({
        type: 'immersiveengineering:blueprint',
        inputs: [
            {
                count: 3,
                base_ingredient: {
                    tag: 'forge:plates/steel'
                }
            },
            {
                item: 'immersiveengineering:wirecutter'
            }
        ],
        category: 'molds',
        result: {
            item: 'tfcreborn:mold_pipe_frame'
        }
    })

    // Unfired Ceramic Plate
    global.simplePlateRecipe(
        event,
        'minecraft:clay_ball',
        'tfcreborn:ceramic/unfired_ceramic_plate'
    )

    // Ceramic Plate
    event.custom({
        type: 'tfc:heating',
        ingredient: {
            item: 'tfcreborn:ceramic/unfired_ceramic_plate'
        },
        result_item: {
            item: 'tfcreborn:ceramic/ceramic_plate'
        },
        temperature: 1399
    })

    // MLCC Capacitor Block
    event.custom({
        type: 'forestry:carpenter',
        box: [],
        time: 100,
        liquid: {
            Amount: 1000,
            FluidName: 'immersiveengineering:redstone_acid'
        },
        recipe: {
            type: 'minecraft:crafting_shaped',
            category: 'equipment',
            show_notification: true,
            pattern: [
                'SPS',
                'CCC',
                'SPS'
            ],
            key: {
                S: {
                    tag: 'forge:rods/zinc'
                },
                P: {
                    tag: 'forge:plates/nickel'
                },
                C: {
                    item: 'tfcreborn:ceramic/ceramic_plate'
                }
            },
            result: {
                item: 'tfcreborn:capacitor_block'
            }
        }
    })

    // LV MLCC Capacitor Block
    event.custom({
        type: 'forestry:fabricator',
          molten: {
            Amount: 1000,
            FluidName: 'forestry:glass'
        },
        plan: [],
        recipe: {
            type: 'minecraft:crafting_shaped',
            category: 'misc',
            show_notification: true,
            pattern: [
                'R R',
                'PSP',
                'R R'
            ],
            key: {
                R: {
                    tag: 'forge:rods/copper'
                },
                P: {
                    tag: 'forge:sheets/any_bronze'
                },
                S: {
                    item: 'tfcreborn:capacitor_block'
                }
            },
            result: {
                item: 'tfcreborn:lv_capacitor_bank'
            }
        }
    })
    event.custom({
        type: 'forestry:fabricator',
          molten: {
            Amount: 1000,
            FluidName: 'forestry:glass'
        },
        plan: [],
        recipe: {
            type: 'minecraft:crafting_shaped',
            category: 'misc',
            show_notification: true,
            pattern: [
                'RNR',
                'PCP',
                'RNR'
            ],
            key: {
                R: {
                    tag: 'forge:rods/copper'
                },
                N: {
                    tag: 'forge:plates/nickel'
                },
                P: {
                    tag: 'forge:sheets/wrought_iron'
                },
                C: {
                    item: 'tfcreborn:ceramic/ceramic_plate'
                }
            },
            result: {
                item: 'tfcreborn:lv_capacitor_bank'
            }
        }
    })

    // MV MLCC Capacitor Block
    event.custom({
        type: 'forestry:fabricator',
          molten: {
            Amount: 1000,
            FluidName: 'forestry:glass'
        },
        plan: [],
        recipe: {
            type: 'minecraft:crafting_shaped',
            category: 'misc',
            show_notification: true,
            pattern: [
                'R R',
                'PSP',
                'R R'
            ],
            key: {
                R: {
                    tag: 'forge:rods/gold'
                },
                P: {
                    tag: 'forge:sheets/wrought_iron'
                },
                S: {
                    item: 'tfcreborn:lv_capacitor_bank'
                }
            },
            result: {
                item: 'tfcreborn:mv_capacitor_bank'
            }
        }
    })
    event.custom({
        type: 'forestry:fabricator',
          molten: {
            Amount: 1000,
            FluidName: 'forestry:glass'
        },
        plan: [],
        recipe: {
            type: 'minecraft:crafting_shaped',
            category: 'misc',
            show_notification: true,
            pattern: [
                'RNR',
                'PCP',
                'RNR'
            ],
            key: {
                R: {
                    tag: 'forge:rods/gold'
                },
                N: {
                    tag: 'forge:plates/nickel'
                },
                P: {
                    tag: 'forge:sheets/steel'
                },
                C: {
                    item: 'tfcreborn:ceramic/ceramic_plate'
                }
            },
            result: {
                item: 'tfcreborn:mv_capacitor_bank'
            }
        }
    })

    // HV MLCC Capacitor Block
    event.custom({
        type: 'forestry:fabricator',
          molten: {
            Amount: 1000,
            FluidName: 'forestry:glass'
        },
        plan: [],
        recipe: {
            type: 'minecraft:crafting_shaped',
            category: 'misc',
            show_notification: true,
            pattern: [
                'R R',
                'PSP',
                'R R'
            ],
            key: {
                R: {
                    tag: 'forge:rods/electrum'
                },
                P: {
                    tag: 'forge:sheets/steel'
                },
                S: {
                    item: 'tfcreborn:mv_capacitor_bank'
                }
            },
            result: {
                item: 'tfcreborn:hv_capacitor_bank'
            }
        }
    })
    event.custom({
        type: 'forestry:fabricator',
          molten: {
            Amount: 1000,
            FluidName: 'forestry:glass'
        },
        plan: [],
        recipe: {
            type: 'minecraft:crafting_shaped',
            category: 'misc',
            show_notification: true,
            pattern: [
                'RNR',
                'PCP',
                'RNR'
            ],
            key: {
                R: {
                    tag: 'forge:rods/electrum'
                },
                N: {
                    tag: 'forge:plates/nickel'
                },
                P: {
                    tag: 'forge:sheets/black_steel'
                },
                C: {
                    item: 'tfcreborn:ceramic/ceramic_plate'
                }
            },
            result: {
                item: 'tfcreborn:hv_capacitor_bank'
            }
        }
    })

    // Baked Potato
    event.custom({
        type: 'tfc:damage_inputs_shaped_crafting',
        recipe: {
            type: 'tfc:advanced_shaped_crafting',
            pattern: [
                'ZX',
                'YY',
            ],
            key: {
                X: {
                    type: 'tfc:not_rotten',
                    ingredient: {
                        item: 'tfc:food/baked_potato'
                    }
                },
                Y: {
                    type: 'tfc:not_rotten',
                    ingredient: {
                        tag: 'tfc:foods/stuffed_potato_ingredients'
                    }
                },
                Z: {
                    tag: 'tfc:knives'
                }
            },
            result: {
                stack: {
                    item: 'tfcreborn:food/stuffed_potato'
                },
                modifiers: [
                    {
                        type: 'tfc:meal',
                        food: {
                            hunger: 4,
                            saturation: 1,
                            decay_modifier: 3.0
                        },
                        portions: [
                            {
                                ingredient: {
                                    item: 'tfc:food/baked_potato'
                                },
                                nutrient_modifier: 0.8,
                                saturation_modifier: 0.5,
                                water_modifier: 0.5
                            },
                            {
                                nutrient_modifier: 0.8,
                                water_modifier: 0.8,
                                saturation_modifier: 0.8
                            }
                        ]
                    }
                ]
            },
            input_row: 0,
            input_column: 1
        }
    })
})