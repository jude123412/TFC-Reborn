TFCEvents.data(event => {
    
    // Loose Andesite Rock
    event.itemHeat('tfc:rock/loose/andesite', 2.857, 900, 1100)

    // Fluxstone
    event.itemHeat('#tfc:fluxstone', 2.857, null, null)

    // Left Elytra Wing
    event.itemHeat('kubejs:elytra/left_wing', 8.332, 910, 1200)

    // Right Elytra Wing
    event.itemHeat('kubejs:elytra/right_wing', 8.332, 910, 1200)

    // Unfired Refactory Ceramics
    event.itemHeat('kubejs:ceramic/unfired_refactory_brick', 0.8, null, null)

    // Unfired Ceramics
    event.itemHeat('kubejs:insulator/unfired_ceramic', 2.332, null, null)
    event.itemHeat('kubejs:ceramic/unfired_ceramic_plate', 2.332, null, null)

    // Pipe Frame
    event.itemHeat('kubejs:pipe_frame/cobblestone', 2.857, null, null)
    event.itemHeat('kubejs:pipe_frame/iron', 2.857 * 2, 921, 1228)
    event.itemHeat('kubejs:pipe_frame/gold', 1.667 * 2, 636, 848)
    event.itemSize('kubejs:pipe_frame/wood', 'large', 'light')
    event.itemSize('kubejs:pipe_frame/cobblestone', 'large', 'light')
    event.itemSize('kubejs:pipe_frame/stone', 'large', 'light')
    event.itemSize('kubejs:pipe_frame/quartz', 'large', 'light')
    event.itemSize('kubejs:pipe_frame/iron', 'large', 'light')
    event.itemSize('kubejs:pipe_frame/gold', 'large', 'light')
    event.itemSize('kubejs:pipe_frame/clay', 'large', 'light')
    event.itemSize('kubejs:pipe_frame/sandstone', 'large', 'light')
    event.itemSize('kubejs:pipe_frame/obsidian', 'large', 'light')
    event.itemSize('kubejs:pipe_frame/diamond', 'large', 'light')
    event.itemSize('kubejs:pipe_frame/lapis', 'large', 'light')
    event.itemSize('kubejs:pipe_frame/emerald', 'large', 'light')

    // Unfinished Crowbars
    event.itemHeat('kubejs:metal/unfinished_crowbar/iron', 2.857 * 2, 921, 1228)
    event.itemHeat('kubejs:metal/unfinished_crowbar/steel', 2.857 * 2, 924, 1232)
    event.itemHeat('kubejs:metal/unfinished_crowbar/diamond', 2.857 * 2, 924, 1232)

    // Spike Maul Heads
    event.itemHeat('kubejs:metal/spike_maul_head/iron', 2.857 * 2, 921, 1228)
    event.itemHeat('kubejs:metal/spike_maul_head/steel', 2.857 * 2, 924, 1232)
    event.itemHeat('kubejs:metal/spike_maul_head/diamond', 2.857 * 2, 924, 1232)

    // Bronze Grafter Head
    event.itemHeat('kubejs:metal/grafter_head/bronze', 2.857, 570, 760)
    event.itemSize('kubejs:metal/grafter_head/bronze', 'small', 'light')

    // Quicklime
    event.itemSize('kubejs:quicklime', 'small', 'light')

    // Engine Core
    event.itemSize('kubejs:engine_core', 'large', 'heavy')

    // Laser Core
    event.itemSize('kubejs:laser_core', 'large', 'heavy')

    // Wood Board
    event.itemSize('kubejs:wooden_board', 'small', 'medium')

    // Unfinished Engine Core
    event.itemSize('kubejs:unfinished_engine_core', 'normal', 'heavy')

    // Coal Coke
    event.fuel('kubejs:coal_coke', 1550, 2200, null)

    // Block of Coal Coke
    event.fuel('kubejs:coal_coke_block', 1550, 19800, null)

    // Refactory Clay Knapping
    event.knappingType(
        'kubejs:refactory_clay',
        5,
        5,
        'tfc:item.knapping.clay',
        true,
        true,
        false,
        'kubejs:refactory_clay',
        'kubejs:refactory_clay'
    )
})

ServerEvents.recipes(event => {
    const tfc = event.recipes.tfc
    const mekanism = event.recipes.mekanism
    const create = event.recipes.create

    // Andesite Alloy
    tfc.alloy(
        'kubejs:andesite_alloy',
        [
            TFC.alloyPart('kubejs:andesite', 0.95, 0.99),
            TFC.alloyPart('tfc:cast_iron', 0.01, 0.05)
        ]
    )
    tfc.alloy(
        'kubejs:andesite_alloy',
        [
            TFC.alloyPart('kubejs:andesite', 0.95, 0.99),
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
                item: 'kubejs:powder/obsidian',
                chance: 0.25
            }
        ]
    )
    global.simpleCrushingRecipe(
        event,
        'railcraft:crushed_obsidian',
        'kubejs:powder/obsidian',
        1,
        1,
        [
            {
                item: 'kubejs:powder/obsidian',
                chance: 0.25
            }
        ]
    )

    // Block of Coal Coke
    event.shapeless('kubejs:coal_coke_block', [
        '9x #forge:coal_coke'
    ])

    // Iron Sawblade
    tfc.anvil(
        TFC.itemStackProvider.of('kubejs:iron_sawblade'),
        '#forge:gears/wrought_iron',
        [
            'punch_third_last',
            'hit_second_last',
            'upset_last'
        ]
    ).tier(3)

    // Left Elytra Wing
    tfc.anvil(
        TFC.itemStackProvider.of('kubejs:elytra/left_wing'),
        '#forge:double_sheets/invar',
        [
            'bend_third_last',
            'punch_any',
            'hit_any'
        ]
    ).tier(3)
    tfc.heating('kubejs:elytra/left_wing', 1535).resultFluid(Fluid.of('rosia:invar_fluid', 400))

    // Right Elytra Wing
    tfc.anvil(
        TFC.itemStackProvider.of('kubejs:elytra/right_wing'),
        '#forge:double_sheets/invar',
        [
            'bend_third_last',
            'punch_any',
            'hit_any'
        ]
    ).tier(3)
    tfc.heating('kubejs:elytra/right_wing', 1535).resultFluid(Fluid.of('rosia:invar_fluid', 400))


    // Refactory Clay
    event.shaped(
        Item.of('kubejs:refactory_clay'), 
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

    // Refactory Clay Block
    event.shaped(
        Item.of('kubejs:refactory_clay_block'), 
        [
            'CC',
            'CC'
        ],
        {
            C: 'kubejs:refactory_clay'
        }
    )

    // Unfired Refactory Brick
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'kubejs:refactory_clay',
        pattern: [
            'XXXXX',
            '     ',
            'XXXXX',
            '     ',
            'XXXXX'
        ],
        result: {
            item: 'kubejs:ceramic/unfired_refactory_brick',
            count: 3
        }
    })
    global.simpleBrickRecipe(
        event,
        'kubejs:refactory_clay',
        'kubejs:ceramic/unfired_refactory_brick'
    )

    // Refactory Brick
    event.custom({
        type: 'tfc:heating',
        ingredient: {
            item: 'kubejs:ceramic/unfired_refactory_brick'
        },
        result_item: {
            item: 'kubejs:ceramic/refactory_brick'
        },
        temperature: 1399
    })

    // Refactory Bricks
    event.shaped(
        Item.of('kubejs:refactory_bricks', 2), 
        [
            'BMB',
            'MBM',
            'BMB'
        ],
        {
            B: 'kubejs:refactory_brick',
            M: 'tfc:mortar'
        }
    )
    event.shaped(
        Item.of('kubejs:refactory_bricks', 4), 
        [
            'BMB',
            'MFM',
            'BMB'
        ],
        {
            B: 'kubejs:refactory_brick',
            M: 'tfc:mortar',
            F: 'tfc:ceramic/fire_brick'
        }
    )

    // Steel Reinforced Refactory Bricks
    event.shapeless(
        Item.of('kubejs:steel_reinforced_refactory_bricks'),
        [
            '#forge:double_sheets/steel',
            '#forge:plates/black_steel',
            'kubejs:refactory_bricks',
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
            item: 'kubejs:insulator/unfired_ceramic'
        }
    })

    // Ceramic Insulator
    event.custom({
        type: 'tfc:heating',
        ingredient: {
            item: 'kubejs:insulator/unfired_ceramic'
        },
        result_item: {
            item: 'kubejs:insulator/ceramic'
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
            item: 'kubejs:insulator/glass'
        }
    })

    // Quicklime
    event.custom({
        type: 'tfc:heating',
        ingredient: {
            tag: 'tfc:fluxstone'
        },
        result_item: {
            item: 'kubejs:quicklime'
        },
        temperature: 900
    })

    // Wooden Pipe Frame
    event.shaped(
        Item.of('kubejs:pipe_frame/wood', 8), 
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
        mold: 'kubejs:mold_pipe_frame',
        result: {
            item: 'kubejs:pipe_frame/wood',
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
            'X X X',
            ' X X ',
            'X X X',
            ' X X '
        ],
        ingredient: {
            tag: 'bsa:rock/loose'
        },
        result: {
            item: 'kubejs:pipe_frame/cobblestone',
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
        mold: 'kubejs:mold_pipe_frame',
        result: {
            item: 'kubejs:pipe_frame/cobblestone',
            count: 8
        }
    })

    // Stone Pipe Frame
    event.custom({
        type: 'tfc:heating',
        ingredient: {
            item: 'kubejs:pipe_frame/cobblestone'
        },
        result_item: {
            item: 'kubejs:pipe_frame/stone'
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
            tag: 'kubejs:knapping/quartz'
        },
        result: {
            item: 'kubejs:pipe_frame/quartz',
            count: 8
        }
    })
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 1600,
        input: {
            'base_ingredient': {
                tag: 'kubejs:knapping/quartz'
            }
        },
        mold: 'kubejs:mold_pipe_frame',
        result: {
            item: 'kubejs:pipe_frame/quartz',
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
            item: 'kubejs:pipe_frame/iron',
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
        mold: 'kubejs:mold_pipe_frame',
        result: {
            item: 'kubejs:pipe_frame/iron',
            count: 8
        }
    })
    tfc.heating('kubejs:pipe_frame/iron', 1535)
        .resultFluid(Fluid.of('tfc:metal/cast_iron', 25))

    // Gold Pipe Frame
    event.custom({
        type: 'tfc:anvil',
        input: {
            item: 'tfc:metal/double_ingot/gold'
        },
        result: {
            item: 'kubejs:pipe_frame/gold',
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
        mold: 'kubejs:mold_pipe_frame',
        result: {
            item: 'kubejs:pipe_frame/gold',
            count: 8
        }
    })
    tfc.heating('kubejs:pipe_frame/gold', 1060)
        .resultFluid(Fluid.of('tfc:metal/gold', 25))

    // Clay Pipe Frame
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'tfc:clay',
        pattern: [
            ' X X ',
            'X X X',
            ' X X ',
            'X X X',
            ' X X '
        ],
        result: {
            item: 'kubejs:pipe_frame/clay',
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
        mold: 'kubejs:mold_pipe_frame',
        result: {
            item: 'kubejs:pipe_frame/clay',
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
            'X X X',
            ' X X ',
            'X X X',
            ' X X '
        ],
        ingredient: {
            tag: 'kubejs:knapping/sandstone'
        },
        result: {
            item: 'kubejs:pipe_frame/sandstone',
            count: 8
        }
    })
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 1600,
        input: {
            'base_ingredient': {
                tag: 'kubejs:knapping/sandstone'
            }
        },
        mold: 'kubejs:mold_pipe_frame',
        result: {
            item: 'kubejs:pipe_frame/sandstone',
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
            'X X X',
            ' X X ',
            'X X X',
            ' X X '
        ],
        ingredient: {
            tag: 'bsa:knapping/obsidian'
        },
        result: {
            item: 'kubejs:pipe_frame/obsidian',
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
        mold: 'kubejs:mold_pipe_frame',
        result: {
            item: 'kubejs:pipe_frame/obsidian',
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
            'X X X',
            ' X X ',
            'X X X',
            ' X X '
        ],
        ingredient: {
            tag: 'bsa:knapping/diamond'
        },
        result: {
            item: 'kubejs:pipe_frame/diamond',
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
        mold: 'kubejs:mold_pipe_frame',
        result: {
            item: 'kubejs:pipe_frame/diamond',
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
            'X X X',
            ' X X ',
            'X X X',
            ' X X '
        ],
        ingredient: {
            tag: 'kubejs:knapping/lapis'
        },
        result: {
            item: 'kubejs:pipe_frame/lapis',
            count: 8
        }
    })
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 1600,
        input: {
            'base_ingredient': {
                tag: 'kubejs:knapping/lapis'
            }
        },
        mold: 'kubejs:mold_pipe_frame',
        result: {
            item: 'kubejs:pipe_frame/lapis',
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
            'X X X',
            ' X X ',
            'X X X',
            ' X X '
        ],
        ingredient: {
            tag: 'bsa:knapping/emerald'
        },
        result: {
            item: 'kubejs:pipe_frame/emerald',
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
        mold: 'kubejs:mold_pipe_frame',
        result: {
            item: 'kubejs:pipe_frame/emerald',
            count: 8
        }
    })

    // Loose Brown Sandstone
    event.shapeless(
        Item.of('kubejs:sandstone/loose/brown', 4),
        [
            'tfc:raw_sandstone/brown'
        ]
    )

    // Loose White Sandstone
    event.shapeless(
        Item.of('kubejs:sandstone/loose/white', 4),
        [
            'tfc:raw_sandstone/white'
        ]
    )

    // Loose Black Sandstone
    event.shapeless(
        Item.of('kubejs:sandstone/loose/black', 4),
        [
            'tfc:raw_sandstone/black'
        ]
    )

    // Loose Red Sandstone
    event.shapeless(
        Item.of('kubejs:sandstone/loose/red', 4),
        [
            'tfc:raw_sandstone/red'
        ]
    )

    // Loose Yellow Sandstone
    event.shapeless(
        Item.of('kubejs:sandstone/loose/yellow', 4),
        [
            'tfc:raw_sandstone/yellow'
        ]
    )

    // Loose Green Sandstone
    event.shapeless(
        Item.of('kubejs:sandstone/loose/green', 4),
        [
            'tfc:raw_sandstone/green'
        ]
    )

    // Loose Pink Sandstone
    event.shapeless(
        Item.of('kubejs:sandstone/loose/pink', 4),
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
            item: 'kubejs:mana_glass_batch'
        }
    })

    // Alfglass Batch
    event.custom({
        type: 'botania:elven_trade',
        ingredients: [
            {
                item: 'kubejs:mana_glass_batch'
            }
        ],
        output: [
            {
                item: 'kubejs:alf_glass_batch'
            }
        ]
    })

    // Precision Machine Frame
    event.shaped(
        Item.of('kubejs:precision_machine_frame'), 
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
            tag: 'kubejs:knapping/lapis'
        },
        result: {
            item: 'kubejs:unfinished_engine_core'
        }
    })

    // Wooden Board
    event.shaped(
        Item.of('kubejs:wooden_board'), 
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
            tag: 'kubejs:knapping/lapis'
        },
        result: {
            item: 'kubejs:laser_core'
        }
    })

    // Ender Pearl Powder
    global.simpleCrushingRecipe(event, 'minecraft:ender_pearl', 'kubejs:powder/ender')

    // Iron Spike Maul head
    event.custom({
        type: 'tfc:anvil',
        input: {
            item: 'tfc:metal/double_ingot/wrought_iron'
        },
        result: {
            item: 'kubejs:metal/spike_maul_head/iron'
        },
        tier: 3,
        rules: [
            'upset_any',
            'upset_any'
        ],
        "apply_forging_bonus": false
    })
    tfc.heating('kubejs:metal/spike_maul_head/iron', 1535)
        .resultFluid(Fluid.of('tfc:metal/cast_iron', 200))

    // Steel Spike Maul head
    event.custom({
        type: 'tfc:anvil',
        input: {
            tag: 'forge:double_ingots/steel'
        },
        result: {
            item: 'kubejs:metal/spike_maul_head/steel'
        },
        tier: 4,
        rules: [
            'upset_any',
            'upset_any'
        ],
        "apply_forging_bonus": false
    })
    tfc.heating('kubejs:metal/spike_maul_head/steel', 1540)
        .resultFluid(Fluid.of('tfc:metal/steel', 200))

    // Diamond Spike Maul head
    event.custom({
        type: 'tfc:welding',
        first_input: {
            item: 'kubejs:metal/spike_maul_head/iron'
        },
        second_input: {
            tag: 'forge:dusts/diamond'
        },
        tier: 3,
        result: {
            item: 'kubejs:metal/spike_maul_head/diamond'
        }
    })
    tfc.heating('kubejs:metal/spike_maul_head/diamond', 1540)
        .resultFluid(Fluid.of('tfc:metal/unknown', 200))

    // Iron Unfinished Crowbar
    event.custom({
        type: 'tfc:anvil',
        input: {
            tag: 'forge:double_ingots/wrought_iron'
        },
        result: {
            item: 'kubejs:metal/unfinished_crowbar/iron'
        },
        tier: 3,
        rules: [
            'draw_third_last',
            'draw_second_last',
            'bend_last'
        ],
        "apply_forging_bonus": false
    })
    tfc.heating('kubejs:metal/unfinished_crowbar/iron', 1535)
        .resultFluid(Fluid.of('tfc:metal/cast_iron', 200))

    // Steel Unfinished Crowbar
    event.custom({
        type: 'tfc:anvil',
        input: {
            tag: 'forge:double_ingots/steel'
        },
        result: {
            item: 'kubejs:metal/unfinished_crowbar/steel'
        },
        tier: 4,
        rules: [
            'draw_third_last',
            'draw_second_last',
            'bend_last'
        ],
        "apply_forging_bonus": false
    })
    tfc.heating('kubejs:metal/unfinished_crowbar/steel', 1540)
        .resultFluid(Fluid.of('tfc:metal/steel', 200))

    // Diamond Unfinished Crowbar
    event.custom({
        type: 'tfc:welding',
        first_input: {
            item: 'kubejs:metal/unfinished_crowbar/iron'
        },
        second_input: {
            tag: 'forge:dusts/diamond'
        },
        tier: 3,
        result: {
            item: 'kubejs:metal/unfinished_crowbar/diamond'
        }
    })
    tfc.heating('kubejs:metal/unfinished_crowbar/diamond', 1540)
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
            fluid: 'kubejs:nitrate_solution',
            amount: 250
        }
    }).id('nitrate_solution')

    // Concentrated Blasting Mixture
    event.shapeless(
        Item.of('kubejs:powder/concentrated_blasting_mixture', 3), 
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
                item: 'kubejs:powder/concentrated_blasting_mixture'
            }
        },
        input_fluid: {
            ingredient: {
                fluid: 'kubejs:nitrate_solution'
            },
            amount: 250
        },
        output_item: {
            item: 'kubejs:powder/nitrated_blasting_mixture'
        },
        duration: 16000
    }).id('nitrated_blasting_bixture')

    // Wrought Iron Reinforced Fire Bricks
    event.shapeless(
        Item.of('kubejs:iron_reinforced_fire_bricks'),
        [
            '#forge:double_sheets/wrought_iron',
            '#forge:plates/steel',
            'tfc:fire_bricks',
            '#tfc:hammers'
        ]
    ).damageIngredient('#tfc:hammers')

    // Steel Reinforced Fire Bricks
    event.shapeless(
        Item.of('kubejs:steel_reinforced_fire_bricks'),
        [
            '#forge:double_sheets/steel',
            '#forge:plates/black_steel',
            'kubejs:iron_reinforced_fire_bricks',
            '#tfc:hammers'
        ]
    ).damageIngredient('#tfc:hammers')

    // Slag Glass Batch
    event.shapeless(
        Item.of('kubejs:slag_glass_batch', 4),
        [
            '4x #forge:slag',
            '#tfc:glassworking_potash',
            '#forge:dusts/lime'
        ]
    )

    // Rough Gun Stock
    event.shaped(
        Item.of('kubejs:rough_gun_stock'), 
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
                item: 'kubejs:rough_gun_stock'
            }
        ],
        results: [
            {
                item: 'kubejs:gun_stock'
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
            item: 'kubejs:illegal_gun_parts'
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
    global.simpleCrushingRecipe(event, 'tfc:stick_bundle', 'kubejs:powder/wood', 1, 2)
    global.simpleCrushingRecipe(event, 'tfc:stick_bunch', 'kubejs:powder/wood')
    global.simpleCrushingRecipe(event, '#tfc:wood_knapping', 'kubejs:powder/wood')

    // Unfinished Engine Core
    event.shaped(
        Item.of('kubejs:engine_core'), 
        [
            'E',
            'G',
            'P'
        ],
        {
            E: 'kubejs:unfinished_engine_core',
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
            item: 'kubejs:metal/grafter_head/bronze'
        },
        tier: 2,
        rules: [
            'draw_third_last',
            'draw_second_last',
            'bend_last'
        ],
        "apply_forging_bonus": false
    })
    tfc.heating('kubejs:metal/grafter_head/bronze', 950)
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
            item: 'kubejs:pipette_tube'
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
            item: 'kubejs:mold_brick'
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
            item: 'kubejs:mold_pipe_frame'
        }
    })

    // Unfired Ceramic Plate
    global.simplePlateRecipe(
        event,
        'minecraft:clay_ball',
        'kubejs:ceramic/unfired_ceramic_plate'
    )

    // Ceramic Plate
    event.custom({
        type: 'tfc:heating',
        ingredient: {
            item: 'kubejs:ceramic/unfired_ceramic_plate'
        },
        result_item: {
            item: 'kubejs:ceramic/ceramic_plate'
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
                    item: 'kubejs:ceramic/ceramic_plate'
                }
            },
            result: {
                item: 'kubejs:capacitor_block'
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
                    item: 'kubejs:capacitor_block'
                }
            },
            result: {
                item: 'kubejs:lv_capacitor_bank'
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
                    item: 'kubejs:ceramic/ceramic_plate'
                }
            },
            result: {
                item: 'kubejs:lv_capacitor_bank'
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
                    item: 'kubejs:lv_capacitor_bank'
                }
            },
            result: {
                item: 'kubejs:mv_capacitor_bank'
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
                    item: 'kubejs:ceramic/ceramic_plate'
                }
            },
            result: {
                item: 'kubejs:mv_capacitor_bank'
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
                    item: 'kubejs:mv_capacitor_bank'
                }
            },
            result: {
                item: 'kubejs:hv_capacitor_bank'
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
                    item: 'kubejs:ceramic/ceramic_plate'
                }
            },
            result: {
                item: 'kubejs:hv_capacitor_bank'
            }
        }
    })
})