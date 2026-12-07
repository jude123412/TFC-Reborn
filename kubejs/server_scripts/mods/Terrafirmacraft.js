ServerEvents.recipes(event => {
    const lychee = event.recipes.lychee
    const create = event.recipes.create
    const tfc = event.recipes.tfc
    
    event.remove({id: 'tfc:crafting/vanilla/color/white_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/light_gray_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/gray_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/black_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/brown_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/red_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/orange_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/yellow_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/lime_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/green_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/cyan_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/light_blue_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/blue_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/purple_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/magenta_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/color/pink_concrete_powder'})
    event.remove({id: 'tfc:crafting/vanilla/redstone/steel_rail'})
    event.remove({id: 'tfc:crafting/vanilla/redstone/rail'})
    event.remove({id: 'tfc:crafting/vanilla/redstone/steel_hopper'})
    event.remove({id: 'tfc:crafting/vanilla/redstone/hopper'})
    event.remove({id: 'tfc:crafting/vanilla/blue_dye_from_graphite'})

    // Silt Mud bricks
    event.remove({id: 'tfc:crafting/soil/silt_drying_bricks'})
    event.shapeless(Item.of('tfc:drying_bricks/silt'), [
        'tfc:mud/silt',
        '#forge:straw'
    ])
    lychee.block_interacting(
        '#forge:straw', 
        BlockPredicate.of('tfc:mud/silt')
    ).post([ 
        Post.drop_item(Item.of('tfc:drying_bricks/silt')),
        Post.place('minecraft:air')
    ])
    event.remove({id: 'tfc:crafting/soil/silt_mud_bricks'})
    event.shaped(Item.of('tfc:mud_bricks/silt', 4),
    [
        'BB',
        'BB'
    ],
    {
        B: 'tfc:mud_brick/silt'
    })

    // Loam Mud bricks
    event.remove({id: 'tfc:crafting/soil/loam_drying_bricks'})
    event.shapeless(Item.of('tfc:drying_bricks/loam'), [
        'tfc:mud/loam',
        '#forge:straw'
    ])
    lychee.block_interacting(
        '#forge:straw', 
        BlockPredicate.of('tfc:mud/loam')
    ).post([ 
        Post.drop_item(Item.of('tfc:drying_bricks/loam')),
        Post.place('minecraft:air')
    ])
    event.remove({id: 'tfc:crafting/soil/loam_mud_bricks'})
    event.shaped(Item.of('tfc:mud_bricks/loam', 4),
    [
        'BB',
        'BB'
    ],
    {
        B: 'tfc:mud_brick/loam'
    })

    // Sandy Loam Mud bricks
    event.remove({id: 'tfc:crafting/soil/sandy_loam_drying_bricks'})
    event.shapeless(Item.of('tfc:drying_bricks/sandy_loam'), [
        'tfc:mud/sandy_loam',
        '#forge:straw'
    ])
    lychee.block_interacting(
        '#forge:straw', 
        BlockPredicate.of('tfc:mud/sandy_loam')
    ).post([ 
        Post.drop_item(Item.of('tfc:drying_bricks/sandy_loam')),
        Post.place('minecraft:air')
    ])
    event.remove({id: 'tfc:crafting/soil/sandy_loam_mud_bricks'})
    event.shaped(Item.of('tfc:mud_bricks/sandy_loam', 4),
    [
        'BB',
        'BB'
    ],
    {
        B: 'tfc:mud_brick/sandy_loam'
    })

    // Silty Loam Mud bricks
    event.remove({id: 'tfc:crafting/soil/silty_loam_drying_bricks'})
    event.shapeless(Item.of('tfc:drying_bricks/silty_loam'), [
        'tfc:mud/silty_loam',
        '#forge:straw'
    ])
    lychee.block_interacting(
        '#forge:straw', 
        BlockPredicate.of('tfc:mud/silty_loam')
    ).post([ 
        Post.drop_item(Item.of('tfc:drying_bricks/silty_loam')),
        Post.place('minecraft:air')
    ])
    event.remove({id: 'tfc:crafting/soil/silty_loam_mud_bricks'})
    event.shaped(Item.of('tfc:mud_bricks/silty_loam', 4),
    [
        'BB',
        'BB'
    ],
    {
        B: 'tfc:mud_brick/silty_loam'
    })



    // Coke Powder
    tfc.quern(Item.of('tfc:powder/coke', 4), '#forge:coal_coke')
    create.milling(Item.of('tfc:powder/coke', 4), InputItem.of('#forge:coal_coke'))
    create.crushing(Item.of('tfc:powder/coke', 4), InputItem.of('#forge:coal_coke'))
    event.custom({
        type: 'immersiveengineering:crusher',
        energy: 3000,
        input: {
            tag: 'forge:coal_coke'
        },
        result: {
            item: 'tfc:powder/coke',
            count: 4
        },
        secondaries: []
    })
    event.custom({
        type: 'railcraft:crusher',
        ingredient: {
            tag: 'forge:coal_coke'
        },
        outputs: [
            {
                probability: 1.0,
                count: 4,
                result: {
                    item: 'tfc:powder/coke',
                }
            }
        ]
    })
    event.custom({
        type: 'mekanism:crushing',
        input:{
            ingredient: {
                tag: 'forge:coal_coke' 
            }
        },
        output: {
            item: 'tfc:powder/coke',
            count: 4
        }
    })

    // Fireclay
    event.remove({id: 'tfc:crafting/fire_clay'})
    event.shaped(Item.of('tfc:fire_clay'),
    [
        'ACA',
        'CBC',
        'ACA'
    ],
    {
        A: '#tfc:fireclay/alumina',
        C: '#tfc:fireclay/carbon',
        B: '#forge:clay'
    })

    // Raw Iron Bloom
    event.remove({id: 'tfc:bloomery/raw_iron_bloom'})
    tfc.bloomery(
        'tfc:raw_iron_bloom',
        '2x tfcoreprocessing:kindle/charcoal_pellets',
        Fluid.of('tfc:metal/cast_iron', 100),
        15000
    )
    tfc.bloomery(
        'tfc:raw_iron_bloom',
        'tfcoreprocessing:kindle/coke_pellets',
        Fluid.of('tfc:metal/cast_iron', 100),
        15000
    )
    tfc.bloomery(
        'tfc:raw_iron_bloom',
        '2x #forge:charcoal',
        Fluid.of('tfc:metal/cast_iron', 100),
        15000
    )
    tfc.bloomery(
        'tfc:raw_iron_bloom',
        '#forge:coal_coke',
        Fluid.of('tfc:metal/cast_iron', 100),
        15000
    )

    // Wrought Iron Ingot
    event.custom({
        type: 'vintage:hammering',
        hammerBlows: 5,
        ingredients: [
            {
                 item: 'tfc:raw_iron_bloom'
            }
        ],
        results: [
            {
                item: 'tfc:metal/ingot/wrought_iron'
            }
        ]
    })
    event.custom({
        type: 'immersiveengineering:blast_furnace',
        input: {
            tag: 'forge:ingots/cast_iron'
        },
        result: {
            item: 'tfc:metal/ingot/wrought_iron'
        },
        slag: {
            item: 'kubejs:slag'
        },
        time: 1200
    })
    event.custom({
        type: 'immersiveengineering:arc_furnace',
        energy: 51200,
        input: {
            base_ingredient: {
                tag: 'forge:ingots/cast_iron'
            }
        },
        additives: [
            {
                base_ingredient: {
                    tag: 'forge:dusts/coke'
                }
            }
        ],
        results: [
            {
                base_ingredient: {
                    item: 'tfc:metal/ingot/wrought_iron'
                }
            }
        ],
        slag: {
            item: 'kubejs:slag'
        },
        secondaries: [],
        time: 100
    })

    // Steel Ingot
    event.custom({
        type: 'vintage:hammering',
        hammerBlows: 5,
        ingredients: [
            {
                 tag: 'forge:ingots/pig_iron'
            }
        ],
        results: [
            {
                item: 'tfc:metal/ingot/steel'
            }
        ],
    })
    event.custom({
        type: 'immersiveengineering:blast_furnace',
        input: {
            tag: 'forge:ingots/pig_iron'
        },
        result: {
            item: 'tfc:metal/ingot/steel'
        },
        slag: {
            item: 'kubejs:slag'
        },
        time: 1200
    })
    event.custom({
        type: 'immersiveengineering:arc_furnace',
        energy: 51200,
        input: {
            base_ingredient: {
                tag: 'forge:ingots/pig_iron'
            }
        },
        additives: [
            {
                base_ingredient: {
                    tag: 'forge:dusts/coke'
                }
            }
        ],
        results: [
            {
                base_ingredient: {
                    item: 'tfc:metal/ingot/steel'
                }
            }
        ],
        slag: {
            item: 'kubejs:slag'
        },
        secondaries: [],
        time: 100
    })
    
    // Black Steel Ingot
    event.custom({
        type: 'vintage:hammering',
        hammerBlows: 10,
        ingredients: [
            {
                 item: 'tfc:metal/ingot/high_carbon_black_steel'
            }
        ],
        results: [
            {
                item: 'tfc:metal/ingot/black_steel'
            }
        ],
    })
    
    // Blue Steel Ingot
    event.custom({
        type: 'vintage:hammering',
        hammerBlows: 10,
        ingredients: [
            {
                 item: 'tfc:metal/ingot/high_carbon_blue_steel'
            }
        ],
        results: [
            {
                item: 'tfc:metal/ingot/blue_steel'
            }
        ],
    })

    // Red Steel Ingot
    event.custom({
        type: 'vintage:hammering',
        hammerBlows: 10,
        ingredients: [
            {
                 item: 'tfc:metal/ingot/high_carbon_red_steel'
            }
        ],
        results: [
            {
                item: 'tfc:metal/ingot/red_steel'
            }
        ],
    })

    // Windmill Blade
    event.remove({id: 'tfc:crafting/windmill_blade'})
    event.shapeless('tfc:windmill_blade', [
        'tfc:lattice_windmill_blade',
        '2x #tfc:high_quality_cloth'
    ])

    // Rustic Windmill Blade
    event.remove({id: 'tfc:crafting/rustic_windmill_blade'})
    event.shapeless('tfc:rustic_windmill_blade', [
        'tfc:lattice_windmill_blade',
        '2x #tfc:low_quality_cloth'
    ])

    // Lattice Windmill Blade
    event.remove({id: 'tfc:crafting/lattice_windmill_blade'})
    event.shaped('tfc:lattice_windmill_blade',
    [
        'SSS',
        'S S',
        'LLL'
    ],
    {
        S: '#forge:rods/wooden',
        L: '#tfc:lumber'
    })

    // Unrefined Paper
    event.custom({
        type: 'tfc:anvil',
        input: {
            item: 'create:pulp'
        },
        result: {
            item: 'tfc:unrefined_paper'
        },
        tier: 0,
        rules: [
            'hit_any',
            'hit_any',
            'hit_any'
        ],
        "apply_forging_bonus": false
    })
    event.custom({
        type: 'vintage:hammering',
        hammerBlows: 5,
        ingredients: [
            {
                    item: 'create:pulp'
            }
        ],
        results: [
            {
                item: 'tfc:unrefined_paper'
            }
        ]
    })

    // Flux
    event.remove({id: 'tfc:quern/fluxstone'})
    event.remove({id: 'tfc_ie_addon:crusher/fluxstone'})
    event.remove({id: 'tfc:crafting/flux'})
    event.shapeless(
        Item.of('tfc:powder/flux', 2),
        [
            'kubejs:quicklime',
            '#tfc:hammers'
        ]
    ).damageIngredient('#tfc:hammers')
    tfc.quern(
        Item.of('tfc:powder/flux', 2),
        'kubejs:quicklime'
    )
    event.custom({
        type: 'create:milling',
        ingredients: [
            {
                item: 'tfc:ore/borax'
            }
        ],
        processingTime: 200,
        results: [
            {
                item: 'tfc:powder/flux',
                count: 6
            }
        ]
    })
    event.custom({
        type: 'create:milling',
        ingredients: [
            {
                item: 'kubejs:quicklime'
            }
        ],
        processingTime: 200,
        results: [
            {
                item: 'tfc:powder/flux',
                count: 2
            }
        ]
    })
    event.custom({
        type: 'railcraft:crusher',
        ingredient: {
            item: 'tfc:ore/borax'
        },
        outputs: [
            {
                probability: 1.0,
                result: {
                    item: 'tfc:powder/flux'      
                },
                count: 6
            }
        ]
    })
    event.custom({
        type: 'railcraft:crusher',
        ingredient: {
            item: 'kubejs:quicklime'
        },
        outputs: [
            {
                probability: 1.0,
                result: {
                    item: 'tfc:powder/flux'      
                },
                count: 2
            }
        ]
    })
    event.custom({
        type: "immersiveengineering:crusher",
        energy: 3000,
        input: {
            item: 'kubejs:quicklime'
        },
        result: {
            item: 'tfc:powder/flux',
            count: 2
        },
        secondaries: []
    })
    event.custom({
        type: 'mekanism:crushing',
        input: {
            ingredient: {
                item: 'tfc:ore/borax'
            }
        },
        output: {
            item: 'tfc:powder/flux',
            count: 6
        }
    })
    event.custom({
        type: 'mekanism:crushing',
        input: {
            ingredient: {
                item: 'kubejs:quicklime'
            }
        },
        output: {
            item: 'tfc:powder/flux',
            count: 2
        }
    })

    // Limestone
    event.remove({id: 'tfc:heating/lime'})
    event.shapeless(
        Item.of('tfc:powder/lime', 2),
        [
            '#tfc:fluxstone',
            '#tfc:hammers'
        ]
    ).damageIngredient('#tfc:hammers')
    tfc.quern(
        Item.of('tfc:powder/lime', 2),
        '#tfc:fluxstone'
    )
    event.custom({
        type: 'create:milling',
        ingredients: [
            {
                tag: 'tfc:fluxstone'
            }
        ],
        processingTime: 200,
        results: [
            {
                item: 'tfc:powder/lime',
                count: 2
            }
        ]
    })
    event.custom({
        type: 'railcraft:crusher',
        ingredient: {
            tag: 'tfc:fluxstone'
        },
        outputs: [
            {
                probability: 1.0,
                result: {
                    item: 'tfc:powder/lime'      
                },
                count: 2
            }
        ]
    })
    event.custom({
        type: "immersiveengineering:crusher",
        energy: 3000,
        input: {
            tag: 'tfc:fluxstone'
        },
        result: {
            item: 'tfc:powder/lime',
            count: 2
        },
        secondaries: []
    })
    event.custom({
        type: 'mekanism:crushing',
        input: {
            ingredient: {
                tag: 'tfc:fluxstone'
            }
        },
        output: {
            item: 'tfc:powder/lime',
            count: 2
        }
    })
    
    // Raw Brown Sandstone
    event.shaped(
        Item.of('tfc:raw_sandstone/brown'), 
        [
            'RR',
            'RR'
        ],
        {
            R: 'kubejs:sandstone/loose/brown'
        }
    )

    // Raw White Sandstone
    event.shaped(
        Item.of('tfc:raw_sandstone/white'), 
        [
            'RR',
            'RR'
        ],
        {
            R: 'kubejs:sandstone/loose/white'
        }
    )

    // Raw Black Sandstone
    event.shaped(
        Item.of('tfc:raw_sandstone/black'), 
        [
            'RR',
            'RR'
        ],
        {
            R: 'kubejs:sandstone/loose/black'
        }
    )

    // Raw Red Sandstone
    event.shaped(
        Item.of('tfc:raw_sandstone/red'), 
        [
            'RR',
            'RR'
        ],
        {
            R: 'kubejs:sandstone/loose/red'
        }
    )

    // Raw Yellow Sandstone
    event.shaped(
        Item.of('tfc:raw_sandstone/yellow'), 
        [
            'RR',
            'RR'
        ],
        {
            R: 'kubejs:sandstone/loose/yellow'
        }
    )

    // Raw Green Sandstone
    event.shaped(
        Item.of('tfc:raw_sandstone/green'), 
        [
            'RR',
            'RR'
        ],
        {
            R: 'kubejs:sandstone/loose/green'
        }
    )

    // Raw Pink Sandstone
    event.shaped(
        Item.of('tfc:raw_sandstone/pink'), 
        [
            'RR',
            'RR'
        ],
        {
            R: 'kubejs:sandstone/loose/pink'
        }
    )

    // Wooden Bucket
    event.remove({id: 'tfc:crafting/wooden_bucket'})
    event.custom({
        type: 'tfc:knapping',
        knapping_type: 'kubejs:lumber',
        outside_slot_required: false,
        pattern: [
            'X   X',
            'X   X',
            'X   X',
            'XX XX',
            ' XXX '
        ],
        ingredient: {
            tag: 'tfc:lumber'
        },
        result: {
            item: 'tfc:wooden_bucket'
        }
    })

    // Weak Red Steel Ingot
    event.custom({
        type: 'immersiveengineering:arc_furnace',
        energy: 51200,
        input: {
            base_ingredient: {
                tag: 'forge:ingots/black_steel',
            },
            count: 5
        },
        additives: [
            {
                base_ingredient: {
                    tag: 'forge:ingots/steel',
                },
                count: 4
            },
            {
                base_ingredient: {
                    tag: 'forge:ingots/brass',
                },
                count: 3
            },
            {
                base_ingredient: {
                    tag: 'forge:ingots/rose_gold',
                },
                count: 3
            }
        ],
        results: [
            {
                base_ingredient: {
                    item: 'tfc:metal/ingot/weak_red_steel'
                },
                count: 15
            }
        ],
        secondaries: [],
        time: 100
    })

    // Weak Blue Steel Ingot
    event.custom({
        type: 'immersiveengineering:arc_furnace',
        energy: 51200,
        input: {
            base_ingredient: {
                tag: 'forge:ingots/black_steel',
            },
            count: 5
        },
        additives: [
            {
                base_ingredient: {
                    tag: 'forge:ingots/steel',
                },
                count: 4
            },
            {
                base_ingredient: {
                    tag: 'forge:ingots/sterling_silver',
                },
                count: 3
            },
            {
                base_ingredient: {
                    tag: 'forge:ingots/bismuth_bronze',
                },
                count: 3
            }
        ],
        results: [
            {
                base_ingredient: {
                    item: 'tfc:metal/ingot/weak_blue_steel'
                },
                count: 15
            }
        ],
        secondaries: [],
        time: 100
    })

    // Rose Gold
    event.custom({
        type: 'immersiveengineering:arc_furnace',
        energy: 51200,
        input: {
            base_ingredient: {
                tag: 'forge:ingots/gold',
            },
            count: 4
        },
        additives: [
            {
                base_ingredient: {
                    tag: 'forge:ingots/copper',
                },
            }
        ],
        results: [
            {
                base_ingredient: {
                    item: 'tfc:metal/ingot/rose_gold'
                },
                count: 5
            }
        ],
        secondaries: [],
        time: 100
    })

    // Bismuth Bronze Ingot
    event.custom({
        type: 'immersiveengineering:arc_furnace',
        energy: 51200,
        input: {
            base_ingredient: {
                tag: 'forge:ingots/copper'
            },
            count: 3
        },
        additives: [
            {
                base_ingredient: {
                    tag: 'forge:ingots/zinc'
                }
            },
            {
                base_ingredient: {
                    tag: 'forge:ingots/bismuth'
                }
            }
        ],
        results: [
            {
                base_ingredient: {
                    item: 'tfc:metal/ingot/bismuth_bronze'
                },
                count: 5
            }
        ],
        secondaries: [],
        time: 100
    })

    // Black Bronze Ingot
    event.custom({
        type: 'immersiveengineering:arc_furnace',
        energy: 51200,
        input: {
            base_ingredient: {
                tag: 'forge:ingots/copper',
            },
            count: 3
        },
        additives: [
            {
                base_ingredient: {
                    tag: 'forge:ingots/gold'
                }
            },
            {
                base_ingredient: {
                    tag: 'forge:ingots/silver'
                }
            }
        ],
        results: [
            {
                base_ingredient: {
                    item: 'tfc:metal/ingot/black_bronze'
                },
                count: 5
            }
        ],
        secondaries: [],
        time: 100
    })

    // Week Steel Ingot
    event.custom({
        type: 'immersiveengineering:arc_furnace',
        energy: 51200,
        input: {
            base_ingredient: {
                tag: 'forge:ingots/steel'
            },
            count: 3
        },
        additives: [
            {
                base_ingredient: {
                    tag: 'forge:ingots/black_bronze',
                }
            },
            {
                base_ingredient: {
                    tag: 'forge:ingots/nickel',
                }
            }
        ],
        results: [
            {
                base_ingredient: {
                    item: 'tfc:metal/ingot/weak_steel'
                },
                count: 5
            }
        ],
        secondaries: [],
        time: 100
    })

    // Pig Iron Ingot
    event.custom({
        type: 'immersiveengineering:blast_furnace',
        input: {
            tag: 'forge:ingots/wrought_iron'
        },
        result: {
            item: 'tfc:metal/ingot/pig_iron'
        },
        slag: {
            item: 'kubejs:slag'
        },
        time: 1200
    })
    event.custom({
        type: 'immersiveengineering:arc_furnace',
        energy: 51200,
        input: {
            base_ingredient: {
                tag: 'forge:ingots/wrought_iron',
            }
        },
        additives: [
            {
                base_ingredient: {
                    tag: 'forge:dusts/coke',
                }
            }
        ],
        results: [
            {
                base_ingredient: {
                    item: 'tfc:metal/ingot/pig_iron'
                }
            }
        ],
        slag: {
            item: 'kubejs:slag'
        },
        secondaries: [],
        time: 100
    })

    // Unfired Brick
    global.simpleBrickRecipe(
        event,
        'minecraft:clay_ball',
        'tfc:ceramic/unfired_brick',
        [
            'artisanal:crafting/ceramic/unfired_brick'
        ]
    )

    // Unfired Fire Brick
    global.simpleBrickRecipe(
        event,
        'tfc:fire_clay',
        'tfc:ceramic/unfired_fire_brick',
        [
            'kubejs:kjs/tfc_ceramic_unfired_fire_brick'
        ]
    )

    // Raw Alabaster
    event.remove({id: 'tfc:barrel/raw_alabaster'})
    event.custom({
        type: 'tfc:barrel_sealed',
        input_item: {
            ingredient: {
                tag: 'forge:dusts/gypsum',
                count: 4
            }
        },
        input_fluid: {
            ingredient: {
                fluid: 'tfc:limewater'
            },
            amount: 100
        },
        output_item: {
            item: 'tfc:alabaster/raw'
        },
        duration: 1000
    }).id('raw_alabaster')

    // Alabaster Brick
    global.simpleBrickRecipe(
        event,
        'kubejs:powder/gypsum',
        'tfc:alabaster_brick',
        [
            'tfc:crafting/alabaster_brick'
        ]
    )
})