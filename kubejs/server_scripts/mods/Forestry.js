TFCEvents.data(event => {

    // Grafter
    event.itemHeat('forestry:grafter', 2.857, 570, 760)

    // Spectacles
    event.itemHeat('forestry:naturalist_helmet', 2.857 * 2.5, 570, 760)
})

ServerEvents.recipes(event => {
    const tfc = event.recipes.tfc

    // RegEx Recipe Removal
    event.remove({id: /forestry:big_candle_.*/})
    event.remove({id: /forestry:jumbo_candle_.*/})

    // Recipe Removal
    event.remove({id: 'forestry:gear_tin'})
    event.remove({id: 'forestry:gear_copper'})
    event.remove({id: 'forestry:gear_iron'})
    event.remove({id: 'forestry:gear_bronze'})
    event.remove({id: 'forestry:apatite_from_blasting'})
    event.remove({id: 'forestry:apatite'})
    event.remove({id: 'forestry:ingot_tin_from_blasting'})
    event.remove({id: 'forestry:ingot_tin'})
    event.remove({id: 'forestry:raw_tin_from_raw_tin_block'})
    event.remove({id: 'mobees:tin_from_bits'})
    event.remove({id: 'forestry:ingot_tin_from_resource_storage_tin'})
    event.remove({id: 'forestry:tin_from_nuggets'})
    event.remove({id: 'forestry:tin_nugget'})
    event.remove({id: 'forestry:ingot_bronze_from_resource_storage_bronze'})
    event.remove({id: 'forestry:carpenter/reclaim_bronze_pickaxe'})
    event.remove({id: 'forestry:carpenter/reclaim_bronze_hoe'})
    event.remove({id: 'forestry:carpenter/reclaim_bronze_shovel'})
    event.remove({id: 'forestry:carpenter/reclaim_bronze_sword'})
    event.remove({id: 'forestry:carpenter/reclaim_bronze_axe'})
    event.remove({id: 'forestry:carpenter/crates/unpack/forestry/ingot_bronze'})
    event.remove({id: 'forestry:carpenter/crates/pack/forestry/ingot_bronze'})
    event.remove({id: 'forestry:raw_tin_block'})
    event.remove({id: 'forestry:resource_storage_tin'})
    event.remove({id: 'forestry:resource_storage_bronze'})
    event.remove({id: 'forestry:carpenter/carton'})
    event.remove({id: 'forestry:bronze_pickaxe'})
    event.remove({id: 'forestry:bronze_shovel'})
    event.remove({id: 'forestry:bronze_axe'})
    event.remove({id: 'forestry:bronze_sword'})
    event.remove({id: 'forestry:bronze_hoe'})
    event.remove({id: 'forestry:kit_pickaxe'})
    event.remove({id: 'forestry:carpenter/kit_pickaxe'})
    event.remove({id: 'forestry:kit_shovel'})
    event.remove({id: 'forestry:carpenter/kit_shovel'})
    event.remove({id: 'forestry:axe_kit'})
    event.remove({id: 'forestry:carpenter/kit_axe'})
    event.remove({id: 'forestry:sword_kit'})
    event.remove({id: 'forestry:carpenter/kit_sword'})
    event.remove({id: 'forestry:hoe_kit'})
    event.remove({id: 'forestry:carpenter/kit_hoe'})
    event.remove({id: 'forestry:beeswax_candles'})
    event.remove({id: 'forestry:torch_from_wax'})
    event.remove({id: 'forestry:bottled_honey_drops'})
    event.remove({id: 'forestry:honey_drop_block'})
    event.remove({id: 'forestry:carpenter/candles'})

    // Scoop
    event.remove({id: 'forestry:scoop'})
    event.shaped(
        Item.of('forestry:scoop'),
        [
            'SWS',
            'SSS',
            ' S '
        ],
        {
            S: '#forge:rods/wooden',
            W: '#tfc:high_quality_cloth'
        }
    )

    // Bee Smoker
    event.replaceInput(
        {id: 'forestry:smoker'},
        'minecraft:flint_and_steel',
        '#tfc:starts_fires_with_durability'
    )

    // Grafter
    event.remove({id: 'forestry:grafter'})
    event.shaped(
        Item.of('forestry:grafter'),
        [
            'H',
            'S'
        ],
        {
            H: 'tfcreborn:metal/grafter_head/bronze',
            S: '#forge:rods/wooden',
        }
    )
    tfc.heating('forestry:grafter', 950)
        .resultFluid(Fluid.of('tfc:metal/bronze', 100))
        .useDurability(true)

    // Spectacles
    event.remove({id: 'forestry:naturalist_helmet'})
    event.shaped(
        Item.of('forestry:naturalist_helmet'),
        [
            'PSP',
            'L L'
        ],
        {
            P: '#forge:plates/bronze',
            S: '#forge:rods/bronze',
            L: 'tfc:lens'
        }
    )
    tfc.heating('forestry:naturalist_helmet', 950)
        .resultFluid(Fluid.of('tfc:metal/bronze', 250))
        .useDurability(true)

    // Wrench
    event.remove({id: 'forestry:wrench'})
    event.custom({
        type: 'tfc:anvil',
        input: {
            tag: 'forge:ingots/bronze'
        },
        result: {
            item: 'forestry:wrench'
        },
        tier: 2,
        rules: [
            'bend_third_last',
            'bend_second_last',
            'hit_last'
        ],
        "apply_forging_bonus": false
    })

    // Pipette
    event.remove({id: 'forestry:pipette'})
    event.shaped(
        Item.of('forestry:pipette'),
        [
            'NL',
            'PS'
        ],
        {
            N: '#tfc:sewing_needles',
            L: '#forge:leather',
            P: 'tfcreborn:pipette_tube',
            S: '#forge:string'
        }
    ).damageIngredient('#tfc:sewing_needles')

    // Soldering Iron
    event.remove({id: 'forestry:carpenter/soldering_iron'})
    event.custom({
        type: 'forestry:carpenter',
        box: [],
        time: 40,
        liquid: {
            Amount: 1000,
            FluidName: 'minecraft:water'
        },
        recipe: {
            type: 'minecraft:crafting_shaped',
            category: 'equipment',
            show_notification: true,
            result: {
                item: 'forestry:soldering_iron'
            },
            pattern: [
                'R  ',
                ' RD',
                ' CP'
            ],
            key: {
                R: {
                    tag: 'forge:rods/wrought_iron'
                },
                D: {
                    tag: 'forge:dusts/redstone'
                },
                C: {
                    item: 'forestry:circuit_board_basic'
                },
                P: {
                    tag: 'forge:plates/bronze'
                }
            },

        }
    })

    // Pipette
    event.remove({id: 'forestry:worktable'})
    event.shaped(
        Item.of('forestry:worktable'),
        [
            'BT',
            'CS'
        ],
        {
            B: '#tfc:books',
            T: '#tfc:saws',
            C: '#tfc:workbenches',
            S: '#forge:chests/wooden'
        }
    ).damageIngredient('#tfc:saws')

    // Peat-Fired Engine
    event.remove({id: 'forestry:engine_peat'})
    event.shaped(
        Item.of('forestry:engine_peat'),
        [
            'WWW',
            ' C ',
            'GBG'
        ],
        {
            W: '#forge:plates/copper',
            C: 'tfcreborn:engine_core',
            G: 'tfcreborn:metal/gear/copper',
            B: 'buildcraftsilicon:redstone_chipset/red'
        }
    )

    // Biogas Engine
    event.remove({id: 'forestry:engine_biogas'})
    event.shaped(
        Item.of('forestry:engine_biogas'),
        [
            'WWW',
            ' C ',
            'GBG'
        ],
        {
            W: '#forge:plates/bronze',
            C: 'tfcreborn:engine_core',
            G: 'tfcreborn:metal/gear/bronze',
            B: 'buildcraftsilicon:redstone_chipset/red'
        }
    )

    // Clockwork Engine
    event.remove({id: 'forestry:engine_clockwork'})
    event.shaped(
        Item.of('forestry:engine_clockwork'),
        [
            'WWW',
            ' C ',
            'ABH'
        ],
        {
            W: '#forge:plates/gold',
            C: 'tfcreborn:engine_core',
            A: 'create_connected:kinetic_battery',
            H: 'create:hand_crank',
            B: 'buildcraftrobotics:redstone_board'
        }
    )

    // Combustion Engine
    event.remove({id: 'forestry:engine_combustion'})
    event.shaped(
        Item.of('forestry:engine_combustion'),
        [
            'WWW',
            ' C ',
            'GBG'
        ],
        {
            W: '#forge:plates/wrought_iron',
            C: 'tfcreborn:engine_core',
            G: 'tfcreborn:metal/gear/wrought_iron',
            B: 'buildcraftsilicon:redstone_chipset/red'
        }
    )

    // Solar Engine
    event.remove({id: 'forestry:engine_solar'})
    event.shaped(
        Item.of('forestry:engine_solar'),
        [
            'WWW',
            ' C ',
            'GBG'
        ],
        {
            W: '#forge:plates/tin',
            C: 'tfcreborn:engine_core',
            G: 'tfcreborn:metal/gear/tin',
            B: 'buildcraftsilicon:redstone_chipset/red'
        }
    )

    // Solar Pannel
    event.remove({id: 'forestry:solar_panel'})
    event.shaped(
        Item.of('forestry:solar_panel'),
        [
            'GGG',
            'SSS',
            'PTP'
        ],
        {
            G: '#forge:glass_panes/colorless',
            S: 'forestry:solar_cell',
            P: '#forge:plates/tin',
            T: 'forestry:electron_tube_copper'
        }
    )

    // Thermionic Fabricator
    event.remove({id: 'forestry:fabricator'})
    event.shaped(
        Item.of('forestry:fabricator'),
        [
            'SGS',
            'GCG',
            'RWR'
        ],
        {
            S: '#forge:sheets/gold',
            G: '#forge:glass/colorless',
            C: 'forestry:sturdy_machine',
            R: 'buildcraftsilicon:redstone_chipset/iron',
            W: 'forestry:worktable'
        }
    )

    // Carpenter
    event.remove({id: 'forestry:carpenter'})
    event.shaped(
        Item.of('forestry:carpenter'),
        [
            'MAM',
            'GCG',
            'RWR'
        ],
        {
            M: 'create:mechanical_arm',
            A: 'create_connected:control_chip',
            G: '#forge:glass/colorless',
            C: 'forestry:sturdy_machine',
            R: 'buildcraftsilicon:redstone_chipset/gold',
            W: 'forestry:worktable'
        }
    )

    // Centrifuge
    event.remove({id: 'forestry:centrifuge'})
    event.shaped(
        Item.of('forestry:centrifuge'),
        [
            'RGR',
            'ACA',
            'RGR'
        ],
        {
            R: 'buildcraftsilicon:redstone_chipset/iron',
            G: '#forge:glass/colorless',
            A: '#forge:gears/bronze',
            C: 'forestry:sturdy_machine'
        }
    )

    // Fermenter
    event.remove({id: 'forestry:fermenter'})
    event.shaped(
        Item.of('forestry:fermenter'),
        [
            'ABA',
            'GCG',
            'RAR'
        ],
        {
            A: '#forge:gears/copper',
            B: '#tfc:barrels',
            G: '#forge:glass/colorless',
            C: 'forestry:sturdy_machine',
            R: 'buildcraftsilicon:redstone_chipset/iron'
        }
    )

    // Moistener
    event.remove({id: 'forestry:moistener'})
    event.custom({
        type: 'minecraft:crafting_shaped',
        result: {
            item: 'forestry:moistener'
        },
        pattern: [
            'AGA',
            'WCW',
            'RGR'
        ],
        key: {
            A: {
                tag: 'forge:gears/bronze'
            },
            G: {
                tag: 'forge:glass/colorless'
            },
            W: {
                type: 'immersiveengineering:fluid',
                amount: 1000,
                tag: 'tfc:any_fresh_water'
            },
            C: {
                item: 'forestry:sturdy_machine'
            },
            R: {
                item: 'buildcraftsilicon:redstone_chipset/iron'
            }
        }
    })

    // Smelter
    event.remove({id: 'forestry:smelter'})
    event.shaped(
        Item.of('forestry:smelter'),
        [
            'SGS',
            'WCW',
            'RGR'
        ],
        {
            S: '#forge:sheets/wrought_iron',
            G: '#forge:glass/colorless',
            W: 'rosia:copper_coil',
            C: 'forestry:hardened_machine',
            R: 'buildcraftsilicon:redstone_chipset/diamond'
        }
    )

    // Squeezer
    event.remove({id: 'forestry:squeezer'})
    event.shaped(
        Item.of('forestry:squeezer'),
        [
            'AGA',
            'PCP',
            'RGR'
        ],
        {
            A: '#forge:gears/tin',
            G: '#forge:glass/colorless',
            P: 'minecraft:piston',
            C: 'forestry:sturdy_machine',
            R: 'buildcraftsilicon:redstone_chipset/iron'
        }
    )

    // Still
    event.remove({id: 'forestry:still'})
    event.shaped(
        Item.of('forestry:still'),
        [
            'ADA',
            'GCG',
            'RAR'
        ],
        {
            A: '#forge:gears/wrought_iron',
            D: '#artisanal:metal/distilleries',
            G: '#forge:glass/colorless',
            C: 'forestry:sturdy_machine',
            R: 'buildcraftsilicon:redstone_chipset/iron'
        }
    )

    // Rainmaker
    event.remove({id: 'forestry:rainmaker'})
    event.shaped(
        Item.of('forestry:rainmaker'),
        [
            'SRS',
            'GCG',
            'SRS'
        ],
        {
            S: '#forge:sheets/zinc',
            R: '#forge:rods/wrought_iron',
            G: '#forge:glass/colorless',
            C: 'forestry:hardened_machine'
        }
    )

    // Burning Barrel
    event.remove({id: 'forestry:burn_barrel'})
    event.shaped(
        Item.of('forestry:burn_barrel'),
        [
            'PBP',
            'P P',
            'PPP'
        ],
        {
            P: '#forge:plates/cast_iron',
            B: 'minecraft:iron_bars'
        }
    )

    // Sturdy Casing
    event.remove({id: 'forestry:sturdy_machine'})
    event.shaped(
        Item.of('forestry:sturdy_machine'),
        [
            'SGS',
            'G G',
            'SGS'
        ],
        {
            S: '#forge:sheets/bronze',
            G: '#forge:gears/bronze'
        }
    )

    // Fertilizer
    event.remove({id: 'forestry:fertilizer_ash'})
    event.remove({id: 'forestry:fertilizer_apatite'})
    event.shapeless(
        Item.of('forestry:fertilizer_compound', 4),
        [
            '#forge:dusts/ash',
            '#forge:dusts/ash',
            '#forge:dusts/apatite'
        ]
    )
    event.shapeless(
        Item.of('forestry:fertilizer_compound', 2),
        [
            '#forge:sand',
            '#forge:dusts/apatite'
        ]
    )

    // Bee House
    event.remove({id: 'forestry:bee_house'})
    event.shaped(
        Item.of('forestry:bee_house'),
        [
            'LLL',
            'CCC',
            'LLL'
        ],
        {
            L: '#tfc:lumber',
            C: '#forestry:combs'
        }
    )

    // Apiary
    event.remove({id: 'forestry:apiary'})
    event.shaped(
        Item.of('forestry:apiary'),
        [
            'LLL',
            'FBF',
            'LLL'
        ],
        {
            L: '#tfc:lumber',
            F: 'forestry:frame_untreated',
            B: 'forestry:bee_house'
        }
    )

    // Ash Brick
    global.simpleBrickRecipe(
        event,
        '#forge:dusts/ash',
        'forestry:brick_ash',
        [
            'forestry:carpenter/ash_brick'
        ]
    )

    // Wax Brick
    global.simpleBrickRecipe(
        event,
        'forestry:beeswax',
        'forestry:brick_wax',
        [
            'forestry:wax_bricks_ash',
            'forestry:wax_bricks_sawdust'
        ]
    )

    // Refactory Wax Brick
    global.simpleBrickRecipe(
        event,
        'forestry:refractory_wax',
        'forestry:brick_refractory_wax',
        [
            'forestry:refractory_wax_bricks_ash',
            'forestry:refractory_wax_bricks_sawdust'
        ]
    )

    // Phosphor Torch
    event.remove({id: 'forestry:phosphor_torch'})
    event.shapeless(
        Item.of('forestry:phosphor_torch'),
        [
            'tfc:torch',
            'forestry:phosphor'
        ]
    )

    // Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_normal'),
        [
            'minecraft:candle',
            '3x forestry:beeswax'
        ]
    )
    event.custom({
        type: 'tfc:barrel_sealed',
        input_item: {
            ingredient: {
                tag: 'forestry:big_colored_candles'
            }
        },
        input_fluid: {
            ingredient: {
                fluid: `tfc:lye`
            },
            amount: 25
        },
        output_item: {
            item: 'forestry:big_candle_normal'
        },
        duration: 1000
    }).id('bleach_big_eternal_candle')

    // White Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_white'),
        [
            'minecraft:white_candle',
            '3x forestry:beeswax'
        ]
    )

    // Light Gray Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_light_gray'),
        [
            'minecraft:light_gray_candle',
            '3x forestry:beeswax'
        ]
    )

    // Gray Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_gray'),
        [
            'minecraft:gray_candle',
            '3x forestry:beeswax'
        ]
    )

    // Black Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_black'),
        [
            'minecraft:black_candle',
            '3x forestry:beeswax'
        ]
    )

    // Brown Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_brown'),
        [
            'minecraft:brown_candle',
            '3x forestry:beeswax'
        ]
    )

    // Red Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_red'),
        [
            'minecraft:red_candle',
            '3x forestry:beeswax'
        ]
    )

    // Orange Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_orange'),
        [
            'minecraft:orange_candle',
            '3x forestry:beeswax'
        ]
    )

    // Yellow Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_yellow'),
        [
            'minecraft:yellow_candle',
            '3x forestry:beeswax'
        ]
    )

    // Lime Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_lime'),
        [
            'minecraft:lime_candle',
            '3x forestry:beeswax'
        ]
    )

    // Green Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_green'),
        [
            'minecraft:green_candle',
            '3x forestry:beeswax'
        ]
    )

    // Cyan Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_cyan'),
        [
            'minecraft:cyan_candle',
            '3x forestry:beeswax'
        ]
    )

    // Light Blue Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_light_blue'),
        [
            'minecraft:light_blue_candle',
            '3x forestry:beeswax'
        ]
    )

    // Blue Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_blue'),
        [
            'minecraft:blue_candle',
            '3x forestry:beeswax'
        ]
    )

    // Purple Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_purple'),
        [
            'minecraft:purple_candle',
            '3x forestry:beeswax'
        ]
    )

    // Magenta Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_magenta'),
        [
            'minecraft:magenta_candle',
            '3x forestry:beeswax'
        ]
    )

    // Pink Big Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_pink'),
        [
            'minecraft:pink_candle',
            '3x forestry:beeswax'
        ]
    )

    // Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_normal'),
        [
            'minecraft:candle',
            '8x forestry:beeswax'
        ]
    )
    event.custom({
        type: 'tfc:barrel_sealed',
        input_item: {
            ingredient: {
                tag: 'forestry:jumbo_colored_candles'
            }
        },
        input_fluid: {
            ingredient: {
                fluid: `tfc:lye`
            },
            amount: 25
        },
        output_item: {
            item: 'forestry:jumbo_candle_normal'
        },
        duration: 1000
    }).id('bleach_jumbo_eternal_candle')

    // White Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_white'),
        [
            'minecraft:white_candle',
            '8x forestry:beeswax'
        ]
    )

    // Light Gray Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_light_gray'),
        [
            'minecraft:light_gray_candle',
            '8x forestry:beeswax'
        ]
    )

    // Gray Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_gray'),
        [
            'minecraft:gray_candle',
            '8x forestry:beeswax'
        ]
    )

    // Black Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_black'),
        [
            'minecraft:black_candle',
            '8x forestry:beeswax'
        ]
    )

    // Brown Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_brown'),
        [
            'minecraft:brown_candle',
            '8x forestry:beeswax'
        ]
    )

    // Red Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_red'),
        [
            'minecraft:red_candle',
            '8x forestry:beeswax'
        ]
    )

    // Orange Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_orange'),
        [
            'minecraft:orange_candle',
            '8x forestry:beeswax'
        ]
    )

    // Yellow Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_yellow'),
        [
            'minecraft:yellow_candle',
            '8x forestry:beeswax'
        ]
    )

    // Lime Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_lime'),
        [
            'minecraft:lime_candle',
            '8x forestry:beeswax'
        ]
    )

    // Green Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_green'),
        [
            'minecraft:green_candle',
            '8x forestry:beeswax'
        ]
    )

    // Cyan Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_cyan'),
        [
            'minecraft:cyan_candle',
            '8x forestry:beeswax'
        ]
    )

    // Light Blue Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_light_blue'),
        [
            'minecraft:light_blue_candle',
            '8x forestry:beeswax'
        ]
    )

    // Blue Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_blue'),
        [
            'minecraft:blue_candle',
            '8x forestry:beeswax'
        ]
    )

    // Purple Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_purple'),
        [
            'minecraft:purple_candle',
            '8x forestry:beeswax'
        ]
    )

    // Magenta Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_magenta'),
        [
            'minecraft:magenta_candle',
            '8x forestry:beeswax'
        ]
    )

    // Pink Jumbo Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_pink'),
        [
            'minecraft:pink_candle',
            '8x forestry:beeswax'
        ]
    )

    // Refractory Eternal Candle
    event.remove({id: 'forestry:refractory_candles'})
    event.shapeless(
        Item.of('forestry:refractory_candle'),
        [
            'minecraft:candle',
            'forestry:refractory_wax'
        ]
    )

    // Big Refractory Eternal Candle
    event.shapeless(
        Item.of('forestry:big_candle_refractory'),
        [
            'minecraft:candle',
            '3x forestry:refractory_wax'
        ]
    )

    // Jumbo Refractory Eternal Candle
    event.shapeless(
        Item.of('forestry:jumbo_candle_refractory'),
        [
            'minecraft:candle',
            '8x forestry:refractory_wax'
        ]
    )
})