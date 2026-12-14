TFCEvents.data(event => {

    // Cake Base
    event.itemHeat('createaddition:cake_base', 1.0, null, null)

    // Baked Cake Base
    event.itemHeat('createaddition:cake_base_baked', 1.0, null, null)
})

ServerEvents.recipes(event => {

    // Recipe Removal
    event.remove({id: 'createdieselgenerators:crafting/engine_piston'})
    event.remove({id: 'createdieselgenerators:crafting/wire_cutters'})
    event.remove({id: 'createdieselgenerators:crafting/hammer'})
    event.remove({id: 'vintage:hammering/netherite_ingot'})
    event.remove({id: 'createaddition:compat/immersiveengineering/crushing/steel_ingot'})
    event.remove({id: 'createaddition:compat/immersiveengineering/crushing/coal_coke'})
    event.remove({id: 'createaddition:crushing/diamond'})
    event.remove({id: 'createdieselgenerators:compression_molding/chain'})
    event.remove({id: 'vintage:curving/iron_sheet'})
    event.remove({id: 'createdieselgenerators:compression_molding/bucket'})
    event.remove({id: 'createaddition:crafting/electrum_ingot'})
    event.remove({id: 'createaddition:crafting/electrum'})
    event.remove({id: 'createaddition:mixing/electrum'})
    event.remove({id: 'vintage:craft/vanadium_nuggets_to_ingot'})
    event.remove({id: 'vintage:craft/vanadium_block_to_ingots'})
    event.remove({id: 'vintage:crushing/basalt_recycling'})
    event.remove({id: 'vintage:crushing/basalt'})
    event.remove({id: 'vintage:craft/vanadium_ingot_to_nuggets'})
    event.remove({id: 'vintage:craft/sulfur_item_to_nuggets'})
    event.remove({id: 'vintage:crushing/scoria'})
    event.remove({id: 'vintage:crushing/scoria_recycling'})
    event.remove({id: 'createaddition:crafting/electrum_nugget'})
    event.remove({id: 'createaddition:pressing/aluminum_ingot'})
    event.remove({id: 'createaddition:pressing/lead_ingot'})
    event.remove({id: 'createaddition:pressing/silver_ingot'})
    event.remove({id: 'createaddition:pressing/nickel_ingot'})
    event.remove({id: 'createaddition:pressing/uranium_ingot'})
    event.remove({id: 'createaddition:pressing/constantan_ingot'})
    event.remove({id: 'createaddition:pressing/steel_ingot'})
    event.remove({id: 'createaddition:pressing/electrum_ingot'})
    event.remove({id: 'createaddition:pressing/zinc_ingot'})
    event.remove({id: 'vintage:pressing/andesite_alloy'})
    event.remove({id: 'vintage:pressing/vanadium_ingot'})
    event.remove({id: 'vintage:pressing/bronze_ingot'})
    event.remove({id: 'vintage:pressing/lead_ingot'})
    event.remove({id: 'vintage:pressing/tin_ingot'})
    event.remove({id: 'vintage:pressing/uranium_ingot'})
    event.remove({id: 'vintage:pressing/refined_glowstone_ingot'})
    event.remove({id: 'vintage:pressing/refined_obsidian_ingot'})
    event.remove({id: 'vintage:pressing/osmium_ingot'})
    event.remove({id: 'vintage:pressing/silver_ingot'})
    event.remove({id: 'vintage:pressing/pig_iron_ingot'})
    event.remove({id: 'vintage:pressing/invar_ingot'})
    event.remove({id: 'vintage:pressing/rose_gold_ingot'})
    event.remove({id: 'vintage:pressing/constantan_ingot'})
    event.remove({id: 'vintage:pressing/nickel_ingot'})
    event.remove({id: 'vintage:pressing/refined_radiance'})
    event.remove({id: 'vintage:pressing/shadow_steel'})
    event.remove({id: 'createaddition:crafting/small_connector_copper'})
    event.remove({id: 'createaddition:crafting/small_light_connector'})
    event.remove({id: 'createaddition:crafting/large_connector_gold'})
    event.remove({id: 'createaddition:crafting/large_connector_electrum'})
    event.remove({id: 'createaddition:crafting/redstone_relay'})
    event.remove({id: 'createaddition:filling/cake'})
    event.remove({id: 'createaddition:crafting/electrum_block'})
    event.remove({id: 'createaddition:mixing/biomass_from_crops'})
    event.remove({id: 'createaddition:mixing/biomass_from_honeycomb'})
    event.remove({id: 'createaddition:mixing/biomass_from_plant_foods'})
    event.remove({id: 'createaddition:crafting/spool'})
    event.remove({id: 'createaddition:crafting/copper_spool'})
    event.remove({id: 'createaddition:crafting/gold_spool'})
    event.remove({id: 'createaddition:crafting/electrum_spool'})
    event.remove({id: 'createaddition:crafting/festive_spool'})
    event.remove({id: 'createaddition:compacting/seed_oil'})
    event.remove({id: 'createdieselgenerators:compacting/plant_oil'})
    event.remove({id: 'createdieselgenerators:basin_fermenting/fermentable'})
    event.remove({id: 'createdieselgenerators:basin_fermenting/fermented_spider_eye'})
    event.remove({id: 'createdieselgenerators:bulk_fermenting/fermentable'})
    event.remove({id: 'createdieselgenerators:mixing/biodiesel'})
    event.remove({id: 'createdieselgenerators:distillation/superheated_crude_oil'})
    event.remove({id: 'createdieselgenerators:distillation/crude_oil'})
    event.remove({id: 'createaddition:compat/immersiveengineering/item_application/kiln_brick_using_deployer'})
    event.remove({id: 'createaddition:compat/immersiveengineering/item_application/kiln_brick'})
    event.remove({id: 'steampowered:bronze_cogwheel'})
    event.remove({id: 'steampowered:bronze_large_cogwheel'})
    event.remove({id: 'steampowered:cast_iron_cogwheel'})
    event.remove({id: 'steampowered:cast_iron_large_cogwheel'})
    event.remove({id: 'steampowered:steel_cogwheel'})
    event.remove({id: 'steampowered:steel_large_cogwheel'})
    event.remove({id: 'steampowered:brass_flywheel'})
    event.remove({id: 'steampowered:furnace_engine'})
    event.remove({id: 'steampowered:alternator'})
    event.remove({id: 'vintage:centrifugation/honey_comb'})
    event.remove({id: 'vintage:centrifugation/mud'})
    event.remove({id: 'createaddition:mechanical_crafting/electric_motor'})
    event.remove({id: 'createaddition:mechanical_crafting/alternator'})
    event.remove({id: 'create_new_age:shaped/electrical_connector'})
    event.remove({id: 'create_new_age:shaped/electrical_connector_mirrored'})
    event.remove({id: 'create_new_age:shaped/copper_wire_block'})
    event.remove({id: 'create_new_age:shaped/overcharged_iron_wire_block'})
    event.remove({id: 'create_new_age:shaped/overcharged_golden_wire_block'})
    event.remove({id: 'create_new_age:shaped/overcharged_diamond_wire_block'})
    event.remove({id: 'create_new_age:shaped/street_light'})
    event.remove({id: 'create_new_age:shaped/lamp_post'})
    event.remove({id: 'create_new_age:shapeless/copper_wire'})
    event.remove({id: 'create_new_age:cutting/copper_wire'})
    event.remove({id: 'create_new_age:shapeless/overcharged_iron_wire'})
    event.remove({id: 'create_new_age:cutting/overcharged_iron_wire'})
    event.remove({id: 'create_new_age:shapeless/overcharged_golden_wire'})
    event.remove({id: 'create_new_age:cutting/overcharged_golden_wire'})
    event.remove({id: 'create_new_age:shapeless/overcharged_diamond_wire'})
    event.remove({id: 'create_new_age:sequenced_assembly/overcharged_diamond_wire'})
    event.remove({id: 'create_new_age:pressing/overcharged_iron_sheet'})
    event.remove({id: 'create_new_age:energising/overcharged_iron_sheet'})
    event.remove({id: 'create_new_age:pressing/overcharged_golden_sheet'})
    event.remove({id: 'create_new_age:energising/overcharged_golden_sheet'})

    // Recipe Removal by output
    event.remove({output: 'createdieselgenerators:wood_chip'})

    // Recipe Removal by type
    event.remove({type: 'vintage:coiling'})
    event.remove({type: 'createaddition:rolling'})

    
    // Diesel Engine
    event.remove({id: 'createdieselgenerators:crafting/diesel_engine'})
    event.shaped(
        Item.of('createdieselgenerators:diesel_engine'), 
        [
            ' F ',
            'PSP',
            'BTB'
        ],
        {
            F: '#tfc:starts_fires_with_durability',
            P: 'createdieselgenerators:engine_piston',
            S: '#forge:double_ingots/brass',
            B: 'minecraft:polished_blackstone_slab',
            T: 'create:fluid_tank'
        }
    )

    // Huge Diesel Engine
    event.remove({id: 'createdieselgenerators:crafting/huge_diesel_engine'})
    event.shaped(
        Item.of('createdieselgenerators:huge_diesel_engine'), 
        [
            'AFA',
            'PSP',
            'BTB'
        ],
        {
            A: '#forge:ingots/andesite_alloy',
            F: '#tfc:starts_fires_with_durability',
            P: '#forge:plates/brass',
            S: 'create:steam_engine',
            B: 'create:fluid_pipe',
            T: '#forge:double_ingots/brass'
        }
    )

    // Oil Scanner
    event.replaceInput(
        {id: 'createdieselgenerators:crafting/oil_scanner'},
        'minecraft:iron_ingot',
        '#forge:ingots/wrought_iron'
    )

    // Pumpjack Hole
    event.replaceInput(
        {id: 'createdieselgenerators:crafting/pumpjack_hole'},
        'minecraft:chain',
        'tfc:metal/chain/wrought_iron'
    )

    // Spout
    event.replaceInput(
        {id: 'createdieselgenerators:crafting/pumpjack_head'},
        'minecraft:dried_kelp',
        'tfc:food/dried_kelp'
    )

    // Chip Wood Beam
    event.replaceInput(
        {id: 'createdieselgenerators:crafting/chip_wood_beam'},
        'createdieselgenerators:wood_chip',
        '#forge:dusts/wood'
    )

    // Chip Wood Block
    event.remove({id: 'createdieselgenerators:crafting/chip_wood_block'})
    event.shapeless(
        Item.of('createdieselgenerators:chip_wood_block'),
        [
            '9x kubejs:powder/wood'
        ]
    )

    // Chip Wood to Sawdust
    event.shapeless(
        Item.of('createdieselgenerators:chip_wood_block'),
        [
            'createdieselgenerators:chip_wood_block',
            '#tfc:hammers'
        ]
    ).damageIngredient('#tfc:hammers')

    // Burner
    event.replaceInput(
        {id: 'createdieselgenerators:crafting/burner'},
        'minecraft:flint_and_steel',
        '#tfc:starts_fires_with_durability'
    )

    // Kelp Handle
    event.replaceInput(
        {id: 'createdieselgenerators:crafting/kelp_handle'},
        'minecraft:dried_kelp',
        'tfc:food/dried_kelp'
    )

    // Lighter
    event.remove({id: 'createdieselgenerators:crafting/lighter'})
    event.shaped(
        Item.of('createdieselgenerators:lighter'), 
        [
            ' BL',
            'BSB',
            'BAB'
        ],
        {
            B: '#forge:plates/brass',
            L: '#tfc:starts_fires_with_durability',
            S: '#forge:string',
            A: '#forge:ingots/andesite_alloy'
        }
    )

    // Chemical Sprayer
    event.replaceInput(
        {id: 'createdieselgenerators:mechanical_crafting/chemcial_sprayer'},
        'minecraft:copper_block',
        '#forge:double_ingots/copper'
    )

    // Track layers Bag
    event.remove({id: 'createdieselgenerators:crafting/track_layers_bag'})
    event.shaped(
        Item.of('createdieselgenerators:track_layers_bag'), 
        [
            ' S ',
            'LLL',
            ' A '
        ],
        {
            S: '#forge:string',
            L: '#forge:leather',
            A: '#forge:ingots/andesite_alloy'
        }
    )

    // Oil Scanner
    event.replaceInput(
        {id: 'vintage:craft/spring_coiling_machine'},
        'minecraft:iron_ingot',
        '#forge:ingots/wrought_iron'
    )

    // Helve Hammer
    event.remove({id: 'vintage:mechanical_crafting/helve_hammer'})
    event.shaped(
        Item.of('vintage:helve_hammer'), 
        [
            ' SS',
            'HLC',
            '  M'
        ],
        {
            S: 'vintage:iron_spring',
            H: 'tfc:metal/hammer_head/wrought_iron',
            L: '#minecraft:logs',
            C: 'create:andesite_casing',
            M: 'create:shaft'
        }
    )

    // Lathe
    event.replaceInput(
        {id: 'vintage:mechanical_crafting/lathe'},
        'minecraft:iron_block',
        '#forge:double_ingots/wrought_iron'
    )

    // Convex Curving Head
    event.replaceInput(
        {id: 'vintage:turning/convex_curving_head'},
        'minecraft:iron_block',
        '#forge:double_ingots/wrought_iron'
    )

    // Spring Coiling Machine Wheel
    event.replaceInput(
        {id: 'vintage:craft/spring_coiling_machine_wheel'},
        'minecraft:iron_block',
        '#forge:double_ingots/wrought_iron'
    )

    // Vibrating Table
    event.replaceInput(
        {id: 'vintage:craft/vibrating_table'},
        '#vintage:springs',
        '#vintage:springs/iron'
    )

    // Wrought Iron Spring
    event.custom({
        type: 'vintage:coiling',
        springColor: '828282',
        ingredients: [
            {
                tag: 'forge:rods/wrought_iron'
            }
        ],
        results: [
            {
                item: 'vintage:iron_spring'
            }
        ],
        processingTime: 120
    })

    // Cake Base
    event.remove({id: 'createaddition:compacting/cake_base'})
    event.custom({
        type: 'create:compacting',
        ingredients: [
            {
                tag: 'forge:eggs'
            },
            {
                tag: 'tfc:sweetener',
                count: 2
            },
            {
                tag: 'tfc:cow_food'
            }
        ],
        results: [
            {
                item: 'createaddition:cake_base'
            }
        ]
    })

    // Baked Cake Base
    event.remove({id: 'createaddition:smoking/cake_base_baked'})
    event.custom({
        type: 'tfc:heating',
        ingredient: {
            item: 'createaddition:cake_base'
        },
        result_item: {
            item: 'createaddition:cake_base_baked'
        },
        temperature: 200
    })

    // Tesla Coil
    event.replaceInput(
        {id: 'createaddition:mechanical_crafting/tesla_coil'},
        'createaddition:copper_spool',
        'rosia:copper_coil'
    )

    // Portable Energy Interface
    event.replaceInput(
        {id: 'createaddition:crafting/portable_energy_interface'},
        'createaddition:copper_spool',
        'rosia:copper_coil'
    )

    // Capacitor
    event.remove({id: 'createaddition:crafting/capacitor_1'})
    event.remove({id: 'createaddition:crafting/capacitor_2'})
    event.custom({
        type: 'forestry:fabricator',
          molten: {
            Amount: 500,
            FluidName: 'forestry:glass'
        },
        plan: [],
        recipe: {
            type: 'minecraft:crafting_shaped',
            category: 'misc',
            show_notification: true,
            pattern: [
                ' G ',
                'NCN',
                'SGS'
            ],
            key: {
                G: {
                    tag: 'tfc:fireclay/carbon'
                },
                N: {
                    tag: 'forge:plates/nickel'
                },
                C: {
                    item: 'kubejs:ceramic/ceramic_plate'
                },
                S: {
                    tag: 'forge:rods/zinc'
                }
            },
            result: {
                item: 'createaddition:capacitor'
            }
        }
    })

    // Diamond Grit Sandpaper
    event.remove({id: 'createaddition:crafting/diamond_grit_sandpaper'})
    event.shapeless(
        Item.of('createaddition:diamond_grit_sandpaper'),
        [
            '#forge:paper',
            '#tfc:flux',
            '#forge:slimeballs',
            '2x #forge:dusts/diamond'
        ]
    )

    // Straw
    event.custom({
        type: 'createaddition:rolling',
        input: {
            tag: 'forge:paper'
        },
        result: {
            item: 'createaddition:straw'
        }
    })

    // Biofuel
    event.custom({
        type: 'create:mixing',
        ingredients: [
            {
                tag: 'tfc:sweetener'
            },
            {
                item: 'create:cinder_flour'
            },
            {
                item: 'createaddition:biomass'
            }
        ],
        results:[
            {
                fluid: 'createaddition:bioethanol',
                amount: 125
            }
        ]
    })

    // Bronze Boiler
    event.remove({id: 'steampowered:bronze_boiler'})
    event.shaped(
        Item.of('steampowered:bronze_boiler'), 
        [
            'BBB',
            'BPB',
            'BPB'
        ],
        {
            B: '#forge:plates/bronze',
            P: 'create:fluid_pipe'
        }
    )

    // Bronze Burning Chamber
    event.remove({id: 'steampowered:bronze_burner'})
    event.shaped(
        Item.of('steampowered:bronze_burner'), 
        [
            'BBB',
            'B B',
            'PPP'
        ],
        {
            B: '#forge:plates/bronze',
            P: 'minecraft:bricks'
        }
    )

    // Bronze Steam Engine
    event.remove({id: 'steampowered:bronze_steam_engine'})
    event.shaped(
        Item.of('steampowered:bronze_steam_engine'), 
        [
            'BPI',
            'BSM',
            'BPI'
        ],
        {
            B: '#forge:plates/bronze',
            P: 'create:fluid_pipe',
            I: '#forge:ingots/bronze',
            S: 'createdieselgenerators:engine_piston',
            M: 'tfc:brass_mechanisms'
        }
    )

    // Bronze Flywheel
    event.remove({id: 'steampowered:bronze_flywheel'})
    event.custom({
        type: 'create:mechanical_crafting',
        acceptMirrored: false,
        result: {
            item: 'steampowered:bronze_flywheel'
        },
        pattern: [
            ' III ',
            'ICPCI',
            'IPSPI',
            'ICPCI',
            ' III '
        ],
        key: {
            I: {
                tag: 'forge:ingots/bronze'
            },
            C: {
                tag: 'forge:double_ingots/bronze'
            },
            P: {
                tag:  'minecraft:planks'
            },
            S: {
                item: 'create:shaft'
            }
        }
    })

    // Cast Iron Boiler
    event.remove({id: 'steampowered:cast_iron_boiler'})
    event.shaped(
        Item.of('steampowered:cast_iron_boiler'), 
        [
            'BBB',
            'BPB',
            'BPB'
        ],
        {
            B: '#forge:plates/cast_iron',
            P: 'create:fluid_pipe'
        }
    )

    // Cast Iron Burning Chamber
    event.remove({id: 'steampowered:cast_iron_burner'})
    event.shaped(
        Item.of('steampowered:cast_iron_burner'), 
        [
            'BBB',
            'B B',
            'PPP'
        ],
        {
            B: '#forge:plates/cast_iron',
            P: 'minecraft:bricks'
        }
    )

    // Cast Iron Steam Engine
    event.remove({id: 'steampowered:cast_iron_steam_engine'})
    event.shaped(
        Item.of('steampowered:cast_iron_steam_engine'), 
        [
            'BPI',
            'BSM',
            'BPI'
        ],
        {
            B: '#forge:plates/cast_iron',
            P: 'create:fluid_pipe',
            I: '#forge:ingots/cast_iron',
            S: 'createdieselgenerators:engine_piston',
            M: 'tfc:brass_mechanisms'
        }
    )

    // Cast Iron Flywheel
    event.remove({id: 'steampowered:cast_iron_flywheel'})
    event.custom({
        type: 'create:mechanical_crafting',
        acceptMirrored: false,
        result: {
            item: 'steampowered:cast_iron_flywheel'
        },
        pattern: [
            ' III ',
            'ICPCI',
            'IPSPI',
            'ICPCI',
            ' III '
        ],
        key: {
            I: {
                tag: 'forge:ingots/cast_iron'
            },
            C: {
                tag: 'forge:double_ingots/cast_iron'
            },
            P: {
                tag:  'minecraft:planks'
            },
            S: {
                item: 'create:shaft'
            }
        }
    })

    // Steel Boiler
    event.remove({id: 'steampowered:steel_boiler'})
    event.shaped(
        Item.of('steampowered:steel_boiler'), 
        [
            'BBB',
            'BPB',
            'BPB'
        ],
        {
            B: '#forge:plates/steel',
            P: 'create:fluid_pipe'
        }
    )

    // Steel Burning Chamber
    event.remove({id: 'steampowered:steel_burner'})
    event.shaped(
        Item.of('steampowered:steel_burner'), 
        [
            'BBB',
            'B B',
            'PPP'
        ],
        {
            B: '#forge:plates/steel',
            P: 'minecraft:bricks'
        }
    )

    // Steel Steam Engine
    event.remove({id: 'steampowered:steel_steam_engine'})
    event.shaped(
        Item.of('steampowered:steel_steam_engine'), 
        [
            'BPI',
            'BSM',
            'BPI'
        ],
        {
            B: '#forge:plates/steel',
            P: 'create:fluid_pipe',
            I: '#forge:ingots/steel',
            S: 'createdieselgenerators:engine_piston',
            M: 'tfc:brass_mechanisms'
        }
    )

    // Steel Flywheel
    event.remove({id: 'steampowered:steel_flywheel'})
    event.custom({
        type: 'create:mechanical_crafting',
        acceptMirrored: false,
        result: {
            item: 'steampowered:steel_flywheel'
        },
        pattern: [
            ' III ',
            'ICPCI',
            'IPSPI',
            'ICPCI',
            ' III '
        ],
        key: {
            I: {
                tag: 'forge:ingots/steel'
            },
            C: {
                tag: 'forge:double_ingots/steel'
            },
            P: {
                tag:  'minecraft:planks'
            },
            S: {
                item: 'create:shaft'
            }
        }
    })

    // Basic Energiser
    event.remove({id: 'create_new_age:shapeless/basic_energiser'})
    event.shaped(
        Item.of('create_new_age:basic_energiser'), 
        [
            'ICI',
            ' L '
        ],
        {
            I: '#forge:plates/copper',
            C: 'create:andesite_casing',
            L: 'minecraft:lightning_rod'
        }
    )

    // Advanced Energiser
    event.remove({id: 'create_new_age:shaped/advanced_energiser'})
    event.shaped(
        Item.of('create_new_age:advanced_energiser'), 
        [
            'ICI',
            ' L '
        ],
        {
            I: 'create_new_age:overcharged_gold',
            C: 'create_new_age:basic_energiser',
            L: 'minecraft:lightning_rod'
        }
    )

    // Reinforced Energiser
    event.remove({id: 'create_new_age:shaped/reinforced_energiser'})
    event.shaped(
        Item.of('create_new_age:reinforced_energiser'), 
        [
            'ICI',
            ' L '
        ],
        {
            I: 'create_new_age:overcharged_diamond',
            C: 'create_new_age:advanced_energiser',
            L: 'minecraft:lightning_rod'
        }
    )

    // Generator Coil
    event.remove({id: 'create_new_age:shaped/generator_coil'})
    event.custom({
        type: 'create:mechanical_crafting',
        acceptMirrored: false,
        result: {
            item: 'create_new_age:generator_coil'
        },
        pattern: [
            ' SAS ',
            'SCCCS',
            'ACBCA',
            'SCCCS',
            ' SAS '
        ],
        key: {
            S: {
                tag: 'forge:sheets/wrought_iron'
            },
            C: {
                item: 'immersiveengineering:coil_lv'
            },
            B: {
                item: 'create:shaft'
            },
            A: {
                tag: 'forge:ingots/andesite_alloy'
            }
        }
    })

    // Magnetite Block
    event.shaped(
        Item.of('create_new_age:magnetite_block', 3), 
        [
            'RMR',
            'RMR',
            'RMR'
        ],
        {
            R: '#forge:plates/wrought_iron',
            M: '#artisanal:powders/iron'
        }
    )

    // Redstone Magnet
    event.remove({id: 'create_new_age:shaped/redstone_magnet'})
    event.shaped(
        Item.of('create_new_age:redstone_magnet', 3), 
        [
            'RMR',
            'RMR',
            'RMR'
        ],
        {
            R: '#forge:dusts/redstone',
            M: 'create_new_age:magnetite_block'
        }
    )

    // Layered Magnet
    event.remove({id: 'create_new_age:shaped/layered_magnet'})
    event.shaped(
        Item.of('create_new_age:layered_magnet', 3), 
        [
            'GMG',
            'IMI',
            'GMG'
        ],
        {
            G: 'create_new_age:overcharged_gold',
            M: 'create_new_age:redstone_magnet',
            I: 'create_new_age:overcharged_iron'
        }
    )

    // Fluxuated Magnet
    event.remove({id: 'create_new_age:shaped/fluxuated_magnetite'})
    event.shaped(
        Item.of('create_new_age:fluxuated_magnetite', 3), 
        [
            'GMG',
            'IMI',
            'GMG'
        ],
        {
            G: 'create_new_age:overcharged_gold',
            M: 'create_new_age:layered_magnet',
            I: 'create_new_age:overcharged_diamond'
        }
    )

    // Netherite Magnet
    event.remove({id: 'create_new_age:shaped/netherite_magnet'})
    event.shaped(
        Item.of('create_new_age:netherite_magnet', 3), 
        [
            'GMG',
            'IMI',
            'GMG'
        ],
        {
            G: 'minecraft:netherite_scrap',
            M: 'create_new_age:fluxuated_magnetite',
            I: 'create_new_age:overcharged_diamond'
        }
    )

    // Carbon Brushes
    event.remove({id: 'create_new_age:shaped/carbon_brushes'})
    event.shaped(
        Item.of('create_new_age:carbon_brushes'), 
        [
            'ACA',
            'SWS',
            'ACA'
        ],
        {
            A: '#forge:ingots/andesite_alloy',
            C: 'railcraft:carbon_electrode',
            S: 'vintage:iron_spring',
            W: 'immersiveengineering:coil_lv'
        }
    )

    // Basic Motor
    event.remove({id: 'create_new_age:shaped/basic_motor'})
    event.shaped(
        Item.of('create_new_age:basic_motor'), 
        [
            'A A',
            'MCS',
            'A A'
        ],
        {
            A: '#forge:ingots/andesite_alloy',
            M: 'create_new_age:magnetite_block',
            C: 'immersiveengineering:coil_lv',
            S: 'create:shaft'
        }
    )

    // Advanced Motor
    event.remove({id: 'create_new_age:shaped/advanced_motor'})
    event.shaped(
        Item.of('create_new_age:advanced_motor'), 
        [
            'A A',
            'MCS',
            'A A'
        ],
        {
            A: '#forge:ingots/andesite_alloy',
            M: 'create_new_age:layered_magnet',
            C: 'immersiveengineering:coil_mv',
            S: 'create:shaft'
        }
    )

    // Reinforced Motor
    event.remove({id: 'create_new_age:mechanical_crafting/reinforced_motor'})
    event.shaped(
        Item.of('create_new_age:reinforced_motor'), 
        [
            'A A',
            'MCS',
            'A A'
        ],
        {
            A: '#forge:ingots/andesite_alloy',
            M: 'create_new_age:fluxuated_magnetite',
            C: 'immersiveengineering:coil_hv',
            S: 'create:shaft'
        }
    )

    // Basic Motor Extension
    event.remove({id: 'create_new_age:shaped/basic_motor_extension'})
    event.shaped(
        Item.of('create_new_age:basic_motor_extension'), 
        [
            'OAO',
            'CWC',
            'OAO'
        ],
        {
            O: 'create_new_age:overcharged_iron',
            A: '#forge:ingots/andesite_alloy',
            C: 'create_new_age:copper_circuit',
            W: 'immersiveengineering:coil_lv'
        }
    )

    // Advanced Motor Extension
    event.remove({id: 'create_new_age:mechanical_crafting/advanced_motor_extension'})
    event.shaped(
        Item.of('create_new_age:advanced_motor_extension'), 
        [
            'OAO',
            'CWC',
            'OAO'
        ],
        {
            O: 'create_new_age:overcharged_gold',
            A: '#forge:ingots/andesite_alloy',
            C: 'create_new_age:copper_circuit',
            W: 'immersiveengineering:coil_mv'
        }
    )

    // Heat Pump
    event.replaceInput(
        {id: 'create_new_age:shaped/heat_pump'},
        'create_new_age:thorium',
        '#forge:plates/uranium'
    )

    // Advanced Motor Extension
    event.remove({id: 'create_new_age:shaped/heater'})
    event.shaped(
        Item.of('create_new_age:heater'), 
        [
            'PPP',
            'RPR',
            'HOH'
        ],
        {
            P: '#forge:plates/copper',
            R: '#forge:rods/copper',
            H: 'create_new_age:heat_pipe',
            O: 'create_new_age:overcharged_iron'
        }
    )

    // Stirling Engine
    event.replaceInput(
        {id: 'create_new_age:shaped/stirling_engine'},
        'create_new_age:thorium',
        '#forge:double_ingots/copper'
    )

    // Advanced Motor Extension
    event.remove({id: 'create_new_age:shaped/heater'})
    event.shaped(
        Item.of('create_new_age:heater'), 
        [
            'PPP',
            'RPR',
            'HOH'
        ],
        {
            P: '#forge:plates/copper',
            R: '#forge:rods/copper',
            H: 'create_new_age:heat_pipe',
            O: 'create_new_age:overcharged_iron'
        }
    )

    // Reactor Casing
    event.remove({id: 'create_new_age:sequenced_assembly/reactor_casing'})
    event.custom({
        type: 'create:sequenced_assembly',
        ingredient: {
            item: 'minecraft:bricks'
        },
        loops: 1,
        results: [
            {
                item: 'create_new_age:reactor_casing'
            }
        ],
        sequence: [
            {
                type: 'create_new_age:energising',
                energy_needed: 500,
                ingredients: [
                    {
                        item: 'create_new_age:incomplete_reactor_casing'
                    }
                ],
                results: [
                    {
                        item: 'create_new_age:incomplete_reactor_casing'
                    }
                ]
            },
            {
                type: 'create:deploying',
                ingredients: [
                    {
                        item: 'create_new_age:incomplete_reactor_casing'
                    },
                    {
                        tag: 'forge:plates/lead'
                    }
                ],
                results: [
                    {
                        item: 'create_new_age:incomplete_reactor_casing'
                    }
                ]
            },
            {
                type: 'create:pressing',
                ingredients: [
                    {
                        item: 'create_new_age:incomplete_reactor_casing'
                    }
                ],
                results: [
                    {
                        item: 'create_new_age:incomplete_reactor_casing'
                    }
                ]
            }
        ],
        transitionalItem: {
            item: 'create_new_age:incomplete_reactor_casing'
        }
    })

    // Nuclear Fuel
    event.remove({id: 'create_new_age:sequenced_assembly/nuclear_fuel'})
    event.custom({
        type: 'create:sequenced_assembly',
        ingredient: {
            tag: 'forge:ingots/uranium'
        },
        loops: 1,
        results: [
            {
                item: 'create_new_age:nuclear_fuel'
            }
        ],
        sequence: [
            {
                type: 'create:pressing',
                ingredients: [
                    {
                        item: 'create_new_age:incomplete_fuel'
                    }
                ],
                results: [
                    {
                        item: 'create_new_age:incomplete_fuel'
                    }
                ]
            },
            {
                type: 'create:deploying',
                ingredients: [
                    {
                        item: 'create_new_age:incomplete_fuel'
                    },
                    {
                        tag: 'forge:plates/iron'
                    }
                ],
                results: [
                    {
                        item: 'create_new_age:incomplete_fuel'
                    }
                ]
            },
            {
                type: 'create:pressing',
                ingredients: [
                    {
                        item: 'create_new_age:incomplete_fuel'
                    }
                ],
                results: [
                    {
                        item: 'create_new_age:incomplete_fuel'
                    }
                ]
            }
        ],
        transitionalItem: {
            item: 'create_new_age:incomplete_fuel'
        }
    })

    
    event.remove({id: 'create_new_age:deploying/copper_circuit'})
    event.custom({
        type: 'create:deploying',
        ingredients: [
            {
                item: 'create_new_age:blank_circuit'
            },
            {
                item: 'immersiveengineering:wirecoil_copper'
            }
        ],
        results: [
            {
                item: 'create_new_age:copper_circuit'
            }
        ]
    })
})