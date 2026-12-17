ServerEvents.recipes(event => {
    const tfc = event.recipes.tfc

    // Recipe Removal

    event.remove({id: 'immersiveengineering:crusher/black_dye'})
    event.remove({id: 'immersiveengineering:crusher/nether_gold'})
    event.remove({id: 'immersiveengineering:crafting/coke_to_coal_coke'})
    event.remove({id: 'immersiveengineering:crafting/coal_coke_to_coke'})
    event.remove({id: 'immersiveengineering:crusher/red_sandstone'})
    event.remove({id: 'immersiveengineering:crusher/sandstone'})
    event.remove({id: 'immersiveengineering:crusher/blaze_powder'})
    event.remove({id: 'immersiveengineering:crafting/constantan_mix'})
    event.remove({id: 'immersiveengineering:crafting/electrum_mix'})
    event.remove({id: 'immersiveengineering:crusher/coal_block'})
    event.remove({id: 'immersiveengineering:crusher/coal'})
    event.remove({id: 'immersiveengineering:crusher/coke'})
    event.remove({id: 'immersiveengineering:crusher/coke_block'})
    event.remove({id: 'immersiveengineering:crafting/paper_from_sawdust'})
    event.remove({id: 'immersiveengineering:crafting/torch'})
    event.remove({id: 'immersiveengineering:blastfurnace/steel'})
    event.remove({id: 'immersiveengineering:squeezer/melon_seeds'})
    event.remove({id: 'immersiveengineering:squeezer/beetroot_seeds'})
    event.remove({id: 'immersiveengineering:squeezer/pumpkin_seeds'})
    event.remove({id: 'immersiveengineering:squeezer/wheat_seeds'})
    event.remove({id: 'immersiveengineering:squeezer/hemp_seeds'})
    event.remove({id: 'immersiveengineering:fermenter/glow_berries'})
    event.remove({id: 'immersiveengineering:fermenter/honey'})
    event.remove({id: 'immersiveengineering:fermenter/apple'})
    event.remove({id: 'immersiveengineering:fermenter/sweet_berries'})
    event.remove({id: 'immersiveengineering:fermenter/beetroot'})
    event.remove({id: 'immersiveengineering:fermenter/melon_slice'})
    event.remove({id: 'immersiveengineering:fermenter/potato'})
    event.remove({id: 'immersiveengineering:fermenter/sugar_cane'})
    event.remove({id: 'immersiveengineering:blastfurnace/steel_block'})
    event.remove({id: 'immersiveengineering:arcfurnace/insulating_glass'})
    event.remove({id: 'immersiveengineering:smelting/slag_glass'})
    event.remove({id: 'immersiveengineering:arcfurnace/steel'})
    event.remove({id: 'immersiveengineering:arcfurnace/netherite_scrap'})
    event.remove({id: 'immersiveengineering:arcfurnace/alloy_invar'})
    event.remove({id: 'immersiveengineering:arcfurnace/alloy_rose_gold'})
    event.remove({id: 'immersiveengineering:crusher/white_dye'})
    event.remove({id: 'immersiveengineering:smelting/lead_red'})
    event.remove({id: 'immersiveengineering:crusher/blue_dye'})

    // Recipe Removal by output
    event.remove({output: 'immersiveengineering:dust_wood'})

    // Block of Coal Coke
    event.remove({id: 'tfc_ie_addon:cokeoven/bituminous_coal'})
    event.remove({id: 'immersiveengineering:cokeoven/coke'})
    event.remove({id: 'tfc_ie_addon:cokeoven/lignite'})
    event.custom({
        type: 'immersiveengineering:coke_oven',
        creosote: 4500,
        input: {
            tag: 'forge:storage_blocks/coal'
        },
        result: {
            item: 'tfcreborn:coal_coke_block'
        },
        time: 16200
    })

    // Coal Coke
    event.remove({id: 'immersiveengineering:cokeoven/coke_block'})
    event.custom({
        type: 'immersiveengineering:coke_oven',
        creosote: 500,
        input: {
            item: 'tfc:ore/bituminous_coal'
        },
        result: {
            item: 'tfcreborn:coal_coke'
        },
        time: 1800
    })
    event.custom({
        type: 'immersiveengineering:coke_oven',
        creosote: 250,
        input: {
            item: 'tfc:ore/lignite'
        },
        result: {
            item: 'tfcreborn:coal_coke'
        },
        time: 1800
    })

    // Charcoal
    event.remove({id: 'immersiveengineering:cokeoven/charcoal'})
    event.custom({
        type: 'immersiveengineering:coke_oven',
        creosote: 250,
        input: {
            tag: 'tfc:firepit_logs'
        },
        result: {
            item: 'minecraft:charcoal'
        },
        time: 900
    })

    // Steel Sawblade
    event.remove({id: 'immersiveengineering:crafting/sawblade'})
    tfc.anvil(
        TFC.itemStackProvider.of('immersiveengineering:sawblade'),
        '#forge:gears/steel',
        [
            'punch_third_last',
            'hit_second_last',
            'upset_last'
        ]
    ).tier(4)

    // Treated Wood Lumber
    event.remove({id: 'tfc_ie_addon:barrel/treated_wood'})
    event.custom({
        type: 'tfc:barrel_sealed',
        input_item: {
            ingredient: {
                tag: 'tfc:lumber'
            }
        },
        input_fluid: {
            ingredient: {
                tag: 'forge:creosote'
            },
            amount: 50
        },
        output_item: {
            item: 'tfc_ie_addon:treated_wood_lumber'
        },
        duration: 8000
    }).id('treated_wood_lumber')

    // Treated Stick 
    event.custom({
        type: 'tfc:barrel_sealed',
        input_item: {
            ingredient: {
                tag: 'forge:rods/wooden'
            }
        },
        input_fluid: {
            ingredient: {
                tag: 'forge:creosote'
            },
            amount: 100
        },
        output_item: {
            item: 'immersiveengineering:stick_treated'
        },
        duration: 8000
    }).id('treated_wood_stick')

    // Seed Oil
    event.custom({
        type: 'create:compacting',
        ingredients: [
            {
                tag: 'forge:seeds'
            }
        ],
        results: [
            {
                fluid: 'immersiveengineering:plantoil',
                amount: 10
            }
        ]
    })

    // Redstone Wire Connector
    event.remove({id: 'immersiveengineering:crafting/connector_redstone'})
    event.shaped(
        Item.of('immersiveengineering:connector_redstone', 4),
        [
            ' S ',
            'CRC'
        ],
        {
            R: '#forge:dusts/redstone',
            S: '#forge:rods/electrum',
            C: 'tfcreborn:ceramic/ceramic_insulator'
        }
    )

    // LV Wire Connector
    event.remove({id: 'immersiveengineering:crafting/connector_lv'})
    event.shaped(
        Item.of('immersiveengineering:connector_lv', 4),
        [
            ' S ',
            'CSC',
            'CSC'
        ],
        {
            S: '#forge:rods/copper',
            C: 'tfcreborn:ceramic/ceramic_insulator'
        }
    )

    // LV Wire Relay
    event.remove({id: 'immersiveengineering:crafting/connector_lv_relay'})
    event.shaped(
        Item.of('immersiveengineering:connector_lv_relay', 8),
        [
            ' S ',
            'CSC'
        ],
        {
            S: '#forge:rods/copper',
            C: 'tfcreborn:ceramic/ceramic_insulator'
        }
    )

    // MV Wire Connector
    event.remove({id: 'immersiveengineering:crafting/connector_mv'})
    event.shaped(
        Item.of('immersiveengineering:connector_mv', 4),
        [
            ' S ',
            'CSC',
            'CSC'
        ],
        {
            S: '#forge:rods/electrum',
            C: 'tfcreborn:ceramic/ceramic_insulator'
        }
    )

    // MV Wire Relay
    event.remove({id: 'immersiveengineering:crafting/connector_mv_relay'})
    event.shaped(
        Item.of('immersiveengineering:connector_mv_relay', 8),
        [
            ' S ',
            'CSC'
        ],
        {
            S: '#forge:rods/electrum',
            C: 'tfcreborn:ceramic/ceramic_insulator'
        }
    )

    // HV Wire Connector
    event.remove({id: 'immersiveengineering:crafting/connector_hv'})
    event.shaped(
        Item.of('immersiveengineering:connector_hv', 4),
        [
            ' S ',
            'CSC',
            'CSC'
        ],
        {
            S: '#forge:rods/aluminum',
            C: 'tfcreborn:ceramic/ceramic_insulator'
        }
    )

    // HV Wire Relay
    event.remove({id: 'immersiveengineering:crafting/connector_hv_relay'})
    event.shaped(
        Item.of('immersiveengineering:connector_hv_relay', 8),
        [
            ' S ',
            'CSC',
            'CSC'
        ],
        {
            S: '#forge:rods/aluminum',
            C: 'tfcreborn:glass_insulator'
        }
    )

    // Ethanol
    event.custom({
        type: 'createdieselgenerators:basin_fermenting',
        ingredients: [
            {
                tag: 'tfc:foods/vegetables'
            }
        ],
        processingTime: 400,
        results: [
            {
                fluid: 'immersiveengineering:ethanol',
                amount: 8
            }
        ]
    })
    event.custom({
        type: 'createdieselgenerators:basin_fermenting',
        ingredients: [
            {
                tag: 'tfc:foods/fruits'
            }
        ],
        processingTime: 400,
        results: [
            {
                fluid: 'immersiveengineering:ethanol',
                amount: 12
            }
        ]
    })
    event.custom({
        type: 'createdieselgenerators:basin_fermenting',
        ingredients: [
            {
                tag: 'tfc:foods/grains'
            }
        ],
        processingTime: 400,
        results: [
            {
                fluid: 'immersiveengineering:ethanol',
                amount: 15
            }
        ]
    })
    event.custom({
        type: 'createdieselgenerators:basin_fermenting',
        ingredients: [
            {
                tag: 'tfc:sweetener'
            }
        ],
        processingTime: 400,
        results: [
            {
                fluid: 'immersiveengineering:ethanol',
                amount: 60
            }
        ]
    })
    event.custom({
        type: 'createdieselgenerators:bulk_fermenting',
        ingredients: [
            {
                tag: 'tfc:foods/vegetables'
            }
        ],
        processingTime: 400,
        results: [
            {
                fluid: 'immersiveengineering:ethanol',
                amount: 20
            }
        ]
    })
    event.custom({
        type: 'createdieselgenerators:bulk_fermenting',
        ingredients: [
            {
                tag: 'tfc:foods/fruits'
            }
        ],
        processingTime: 400,
        results: [
            {
                fluid: 'immersiveengineering:ethanol',
                amount: 25
            }
        ]
    })
    event.custom({
        type: 'createdieselgenerators:bulk_fermenting',
        ingredients: [
            {
                tag: 'tfc:foods/grains'
            }
        ],
        processingTime: 400,
        results: [
            {
                fluid: 'immersiveengineering:ethanol',
                amount: 30
            }
        ]
    })
    event.custom({
        type: 'createdieselgenerators:bulk_fermenting',
        ingredients: [
            {
                tag: 'tfc:sweetener'
            }
        ],
        processingTime: 400,
        results: [
            {
                fluid: 'immersiveengineering:ethanol',
                amount: 80
            }
        ]
    })
    event.custom({
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        input: {
            tag: 'tfc:foods/vegetables'
        },
        fluid: {
            fluid: 'immersiveengineering:ethanol',
            amount: 40
        },
        result: {
            item: 'createaddition:biomass'
        }
    })
    event.custom({
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        input: {
            tag: 'tfc:foods/fruits'
        },
        fluid: {
            fluid: 'immersiveengineering:ethanol',
            amount: 50
        },
       result: {
            item: 'createaddition:biomass'
        }   
    })
    event.custom({
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        input: {
            tag: 'tfc:foods/grains'
        },
        fluid: {
            fluid: 'immersiveengineering:ethanol',
            amount: 60
        },
        result: {
            item: 'createaddition:biomass'
        }
    })
    event.custom({
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        input: {
            tag: 'tfc:sweetener'
        },
        fluid: {
            fluid: 'immersiveengineering:ethanol',
            amount: 100
        },
        result: {
            item: 'createaddition:biomass'
        }
    })

    // Biodiesel
    event.custom({
        type: 'create:mixing',
        ingredients: [
            {
                fluidTag: 'forge:plantoil',
                amount: 8
            },
            {
                fluidTag: 'forge:ethanol',
                amount: 8
            },
            {
                tag: 'forge:dusts/saltpeter'
            }
        ],
        results: [
            {
                fluid: 'immersiveengineering:biodiesel',
                amount: 16
            }
        ]
    })

    // Insulating Glass
    event.custom({
        type: 'tfc:glassworking',
        operations: [
            'iron',
            'blow',
            'basin_pour'
        ],
        batch: {
            tag: 'tfc:glass_batches'
        },
        result: {
            item: 'immersiveengineering:insulating_glass'
        }
    })

    // Slag Glass
    event.custom({
        type: 'tfc:glassworking',
        operations: [
            'blow',
            'basin_pour'
        ],
        batch: {
            item: 'tfcreborn:slag_glass_batch'
        },
        result: {
            item: 'immersiveengineering:slag_glass'
        }
    })

    // Redstone Engineering Block
    event.remove({id: 'immersiveengineering:crafting/rs_engineering'})
    event.custom({
        type: 'forestry:carpenter',
        box: [],
        time: 100,
        liquid: {
            Amount: 1000,
            FluidName: 'immersiveengineering:creosote'
        },
        recipe: {
            type: 'minecraft:crafting_shaped',
            category: 'equipment',
            show_notification: true,
            pattern: [
                'SRS',
                'CGC',
                'SRS'
            ],
            key: {
                S: {
                    tag: 'forge:sheetmetals/iron'
                },
                R: {
                    tag: 'forge:dusts/redstone'
                },
                C: {
                    item: 'buildcraftsilicon:redstone_chipset/red'
                },
                G: {
                    tag: 'forge:gears/copper'
                }
            },
            result: {
                item: 'immersiveengineering:rs_engineering',
                count: 4
            }
        }
    })

    // Light Engineering Block
    event.remove({id: 'immersiveengineering:crafting/light_engineering'})
    event.custom({
        type: 'forestry:carpenter',
        box: [],
        time: 100,
        liquid: {
            Amount: 2000,
            FluidName: 'immersiveengineering:creosote'
        },
        recipe: {
            type: 'minecraft:crafting_shaped',
            category: 'equipment',
            show_notification: true,
            pattern: [
                'SRS',
                'CGC',
                'SRS'
            ],
            key: {
                S: {
                    tag: 'forge:sheetmetals/iron'
                },
                R: {
                    item: 'immersiveengineering:component_iron'
                },
                C: {
                    item: 'buildcraftsilicon:redstone_chipset/iron'
                },
                G: {
                    tag: 'forge:gears/copper'
                }
            },
            result: {
                item: 'immersiveengineering:light_engineering',
                count: 4
            }
        }
    })

    // Generator Block
    event.remove({id: 'immersiveengineering:crafting/generator'})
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
                'SRS',
                'CGC',
                'SRS'
            ],
            key: {
                S: {
                    tag: 'forge:sheetmetals/steel'
                },
                R: {
                    item: 'immersiveengineering:coil_mv'
                },
                C: {
                    item: 'buildcraftsilicon:redstone_chipset/gold'
                },
                G: {
                    tag: 'forge:gears/copper'
                }
            },
            result: {
                item: 'immersiveengineering:generator',
                count: 4
            }
        }
    })

    // Heavy Engineering Block
    event.remove({id: 'immersiveengineering:crafting/heavy_engineering'})
    event.custom({
        type: 'forestry:carpenter',
        box: [],
        time: 100,
        liquid: {
            Amount: 4000,
            FluidName: 'immersiveengineering:creosote'
        },
        recipe: {
            type: 'minecraft:crafting_shaped',
            category: 'equipment',
            show_notification: true,
            pattern: [
                'SRS',
                'CGC',
                'SRS'
            ],
            key: {
                S: {
                    tag: 'forge:sheetmetals/iron'
                },
                R: {
                    item: 'immersiveengineering:component_steel'
                },
                C: {
                    item: 'buildcraftsilicon:redstone_chipset/diamond'
                },
                G: {
                    tag: 'forge:gears/electrum'
                }
            },
            result: {
                item: 'immersiveengineering:heavy_engineering',
                count: 4
            }
        }
    })

    // Radiator Block
    event.remove({id: 'immersiveengineering:crafting/radiator'})
    event.custom({
        type: 'forestry:carpenter',
        box: [],
        time: 100,
        liquid: {
            Amount: 4000,
            FluidName: 'minecraft:water'
        },
        recipe: {
            type: 'minecraft:crafting_shaped',
            category: 'equipment',
            show_notification: true,
            pattern: [
                'SRS',
                'CGC',
                'SRS'
            ],
            key: {
                S: {
                    tag: 'forge:sheetmetals/steel'
                },
                R: {
                    tag: 'forge:plates/constantan'
                },
                C: {
                    tag: 'forge:rods/rose_gold'
                },
                G: {
                    item: 'create:fluid_tank'
                }
            },
            result: {
                item: 'immersiveengineering:radiator',
                count: 4
            }
        }
    })

    // LV Capacitor
    event.remove({id: 'immersiveengineering:crafting/capacitor_lv'})
    event.shaped(
        Item.of('immersiveengineering:capacitor_lv'),
        [
            'TPT',
            'ICI',
            'TPT'
        ],
        {
            T: '#forge:treated_wood',
            P: '#forge:plates/lead',
            I: '#forge:ingots/any_bronze',
            C: 'tfcreborn:lv_capacitor_bank'
        }
    )

    // MV Capacitor
    event.remove({id: 'immersiveengineering:crafting/capacitor_mv'})
    event.shaped(
        Item.of('immersiveengineering:capacitor_mv'),
        [
            'TPT',
            'ICI',
            'TPT'
        ],
        {
            T: '#forge:treated_wood',
            P: '#forge:plates/gold',
            I: '#forge:ingots/wrought_iron',
            C: 'tfcreborn:mv_capacitor_bank'
        }
    )

    // HV Capacitor
    event.remove({id: 'immersiveengineering:crafting/capacitor_hv'})
    event.shaped(
        Item.of('immersiveengineering:capacitor_hv'),
        [
            'TPT',
            'ICI',
            'TPT'
        ],
        {
            T: '#forge:treated_wood',
            P: '#forge:plates/electrum',
            I: '#forge:ingots/steel',
            C: 'tfcreborn:hv_capacitor_bank'
        }
    )
})