TFCEvents.data(event => {
    // Bar of Chocolate
    event.foodItem('create:bar_of_chocolate', food => {
        food.hunger(4)
        food.dairy(0.5)
        food.saturation(0.8)
        food.decayModifier(0.5)
    })

    event.foodItem('create:sweet_roll', food => {
        food.hunger(6)
        food.grain(0.8)
        food.dairy(0.5)
        food.saturation(1.6)
        food.decayModifier(3.0)
    })

    event.foodItem('create:chocolate_glazed_berries', food => {
        food.hunger(2)
        food.fruit(0.8)
        food.dairy(0.5)
        food.saturation(1.0)
        food.decayModifier(1.5)
    })

    event.foodItem('create:honeyed_apple', food => {
        food.hunger(4)
        food.fruit(1.0)
        food.saturation(0.8)
        food.decayModifier(1.5)
    })

    event.foodItem('create:builders_tea', food => {
        food.hunger(1)
        food.fruit(0.2)
        food.dairy(0.5)
        food.saturation(0.8)
        food.decayModifier(1.0)
    })
})

ServerEvents.recipes(event => {
    const tfc = event.recipes.tfc
    const create = event.recipes.create

    // Recipe Removal
    event.remove({id: 'create:crafting/kinetics/empty_blaze_burner'})
    event.remove({id: 'create:conversion_0'})
    event.remove({id: 'create:crafting/materials/andesite_alloy'})
    event.remove({id: 'create:crafting/materials/andesite_alloy_from_zinc'})
    event.remove({id: 'create:crafting/materials/andesite_alloy_from_block'})
    event.remove({id: 'create:mixing/andesite_alloy_from_zinc'})
    event.remove({id: 'create:mixing/andesite_alloy'})
    event.remove({id: 'create:milling/wheat'})
    event.remove({id: 'createdieselgenerators:basin_fermenting/dough'})
    event.remove({id: 'create:crafting/appliances/dough'})
    event.remove({id: 'create:splashing/wheat_flour'})
    event.remove({id: 'create:mixing/dough_by_mixing'})
    event.remove({id: 'create:crushing/raw_iron_block'})
    event.remove({id: 'create:crushing/deepslate_iron_ore'})
    event.remove({id: 'create:crushing/deepslate_zinc_ore'})
    event.remove({id: 'create:crushing/raw_zinc_block'})
    event.remove({id: 'create:crushing/raw_zinc'})
    event.remove({id: 'create:crushing/zinc_ore'})
    event.remove({id: 'create:crushing/raw_osmium_block'})
    event.remove({id: 'create:crushing/osmium_ore'})
    event.remove({id: 'create:crushing/raw_osmium'})
    event.remove({id: 'create:crushing/raw_silver'})
    event.remove({id: 'create:crushing/raw_silver_block'})
    event.remove({id: 'create:crushing/silver_ore'})
    event.remove({id: 'create:crushing/tin_ore'})
    event.remove({id: 'create:crushing/raw_tin'})
    event.remove({id: 'create:crushing/raw_tin_block'})
    event.remove({id: 'create:crushing/raw_lead'})
    event.remove({id: 'create:crushing/lead_ore'})
    event.remove({id: 'create:crushing/raw_lead_block'})
    event.remove({id: 'create:crushing/raw_aluminum_block'})
    event.remove({id: 'create:crushing/raw_aluminum'})
    event.remove({id: 'create:crushing/aluminum_ore'})
    event.remove({id: 'create:crushing/raw_uranium'})
    event.remove({id: 'create:crushing/uranium_ore'})
    event.remove({id: 'create:crushing/raw_uranium_block'})
    event.remove({id: 'create:crushing/raw_nickel'})
    event.remove({id: 'create:crushing/nickel_ore'})
    event.remove({id: 'create:crushing/raw_nickel_block'})
    event.remove({id: 'create:compacting/chocolate'})
    event.remove({id: 'create:crushing/deepslate_copper_ore'})
    event.remove({id: 'create:crushing/diamond_ore'})
    event.remove({id: 'create:crushing/raw_copper_block'})
    event.remove({id: 'create:crushing/raw_gold'})
    event.remove({id: 'create:crushing/deepslate_diamond_ore'})
    event.remove({id: 'create:crushing/copper_ore'})
    event.remove({id: 'create:crushing/coal_ore'})
    event.remove({id: 'create:crushing/deepslate_emerald_ore'})
    event.remove({id: 'create:crushing/raw_copper'})
    event.remove({id: 'create:crushing/gold_ore'})
    event.remove({id: 'create:crushing/redstone_ore'})
    event.remove({id: 'create:crushing/deepslate_redstone_ore'})
    event.remove({id: 'create:crushing/deepslate_lapis_ore'})
    event.remove({id: 'create:crushing/raw_iron1'})
    event.remove({id: 'create:crushing/emerald_ore'})
    event.remove({id: 'create:crushing/nether_quartz_ore'})
    event.remove({id: 'create:crushing/lapis_ore'})
    event.remove({id: 'create:crushing/deepslate_gold_ore'})
    event.remove({id: 'create:crushing/iron_ore'})
    event.remove({id: 'create:crushing/raw_gold_block'})
    event.remove({id: 'create:crushing/deepslate_coal_ore'})
    event.remove({id: 'create:crushing/raw_iron'})
    event.remove({id: 'create:compacting/blaze_cake'})
    event.remove({id: 'create:crafting/materials/raw_zinc_block'})
    event.remove({id: 'createaddition:compat/immersiveengineering/fabric_sail'})
    event.remove({id: 'create:mixing/cardboard_pulp'})
    event.remove({id: 'createdieselgenerators:bulk_fermenting/pulp'})
    event.remove({id: 'create:haunting/soul_campfire'})
    event.remove({id: 'create:crushing/compat/immersiveengineering/coke_block'})
    event.remove({id: 'create:crushing/compat/immersiveengineering/coal_coke'})
    event.remove({id: 'create:crafting/appliances/chain_from_zinc'})
    event.remove({id: 'create:crafting/curiosities/cake'})
    event.remove({id: 'create:pressing/sugar_cane'})
    event.remove({id: 'create:blasting/iron_ingot_from_crushed'})
    event.remove({id: 'create:smelting/iron_ingot_from_crushed'})
    event.remove({id: 'create:crushing/iron_horse_armor'})
    event.remove({id: 'create:crafting/materials/copper_ingot'})
    event.remove({id: 'create:blasting/copper_ingot_from_crushed'})
    event.remove({id: 'create:smelting/copper_ingot_from_crushed'})
    event.remove({id: 'create:blasting/gold_ingot_from_crushed'})
    event.remove({id: 'create:smelting/gold_ingot_from_crushed'})
    event.remove({id: 'create:crushing/golden_horse_armor'})
    event.remove({id: 'create:crafting/materials/zinc_ingot_from_decompacting'})
    event.remove({id: 'create:crafting/materials/zinc_ingot_from_compacting'})
    event.remove({id: 'create:blasting/zinc_ingot_from_ore'})
    event.remove({id: 'create:blasting/zinc_ingot_from_raw_ore'})
    event.remove({id: 'create:blasting/zinc_ingot_from_crushed'})
    event.remove({id: 'create:smelting/zinc_ingot_from_crushed'})
    event.remove({id: 'create:smelting/zinc_ingot_from_ore'})
    event.remove({id: 'create:smelting/zinc_ingot_from_raw_ore'})
    event.remove({id: 'create:crafting/materials/brass_ingot_from_compacting'})
    event.remove({id: 'create:crafting/materials/brass_ingot_from_decompacting'})
    event.remove({id: 'create:mixing/brass_ingot'})
    event.remove({id: 'create:blasting/ingot_silver_compat_immersiveengineering'})
    event.remove({id: 'create:blasting/ingot_nickel_compat_immersiveengineering'})
    event.remove({id: 'create:blasting/ingot_aluminum_compat_immersiveengineering'})
    event.remove({id: 'create:smelting/ingot_aluminum_compat_immersiveengineering'})
    event.remove({id: 'create:blasting/ingot_lead_compat_immersiveengineering'})
    event.remove({id: 'create:smelting/ingot_lead_compat_immersiveengineering'})
    event.remove({id: 'create:blasting/ingot_silver_compat_immersiveengineering'})
    event.remove({id: 'create:smelting/ingot_silver_compat_immersiveengineering'})
    event.remove({id: 'create:blasting/ingot_nickel_compat_immersiveengineering'})
    event.remove({id: 'create:smelting/ingot_nickel_compat_immersiveengineering'})
    event.remove({id: 'create:blasting/ingot_uranium_compat_immersiveengineering'})
    event.remove({id: 'create:smelting/ingot_uranium_compat_immersiveengineering'})
    event.remove({id: 'createaddition:compat/immersiveengineering/constantan'})
    event.remove({id: 'create:blasting/ingot_osmium_compat_mekanism'})
    event.remove({id: 'create:smelting/ingot_osmium_compat_mekanism'})
    event.remove({id: 'create:blasting/ingot_tin_compat_mekanism'})
    event.remove({id: 'create:smelting/ingot_tin_compat_mekanism'})
    event.remove({id: 'create:blasting/ingot_lead_compat_mekanism'})
    event.remove({id: 'create:smelting/ingot_lead_compat_mekanism'})
    event.remove({id: 'create:blasting/ingot_uranium_compat_mekanism'})
    event.remove({id: 'create:smelting/ingot_uranium_compat_mekanism'})
    event.remove({id: 'create:crushing/crimsite_recycling'})
    event.remove({id: 'create:crushing/tuff'})
    event.remove({id: 'create:crushing/crimsite'})
    event.remove({id: 'create:crushing/tuff_recycling'})
    event.remove({id: 'create:splashing/gravel'})
    event.remove({id: 'create:splashing/crushed_raw_iron'})
    event.remove({id: 'create:crushing/ochrum_recycling'})
    event.remove({id: 'create:crushing/nether_gold_ore'})
    event.remove({id: 'create:crushing/gilded_blackstone'})
    event.remove({id: 'create:crushing/ochrum'})
    event.remove({id: 'create:crafting/materials/copper_nugget'})
    event.remove({id: 'create:crushing/veridium'})
    event.remove({id: 'create:crushing/veridium_recycling'})
    event.remove({id: 'create:crafting/materials/zinc_nugget_from_decompacting'})
    event.remove({id: 'create:crushing/asurine_recycling'})
    event.remove({id: 'create:crushing/asurine'})
    event.remove({id: 'create:splashing/crushed_raw_zinc'})
    event.remove({id: 'create:crafting/materials/brass_nugget_from_decompacting'})
    event.remove({id: 'create:splashing/immersiveengineering/crushed_raw_lead'})
    event.remove({id: 'create:splashing/immersiveengineering/crushed_raw_silver'})
    event.remove({id: 'create:splashing/immersiveengineering/crushed_raw_nickel'})
    event.remove({id: 'create:splashing/immersiveengineering/crushed_raw_uranium'})
    event.remove({id: 'create:splashing/mekanism/crushed_raw_osmium'})
    event.remove({id: 'create:splashing/mekanism/crushed_raw_tin'})
    event.remove({id: 'create:splashing/mekanism/crushed_raw_lead'})
    event.remove({id: 'create:splashing/mekanism/crushed_raw_uranium'})
    event.remove({id: 'create:splashing/red_sand'})
    event.remove({id: 'create:splashing/soul_sand'})
    event.remove({id: 'create:splashing/crushed_raw_gold'})
    event.remove({id: 'create:splashing/crushed_raw_copper'})
    event.remove({id: 'create:splashing/immersiveengineering/crushed_raw_aluminum'})
    event.remove({id: 'create:pressing/copper_ingot'})
    event.remove({id: 'create:pressing/brass_ingot'})
    event.remove({id: 'create:pressing/iron_ingot'})
    event.remove({id: 'create:pressing/gold_ingot'})
    event.remove({id: 'create:pressing/compat/immersiveengineering/plate_aluminum'})
    event.remove({id: 'create:pressing/compat/immersiveengineering/plate_lead'})
    event.remove({id: 'create:pressing/compat/immersiveengineering/plate_silver'})
    event.remove({id: 'create:pressing/compat/immersiveengineering/plate_nickel'})
    event.remove({id: 'create:pressing/compat/immersiveengineering/plate_uranium'})
    event.remove({id: 'create:pressing/compat/immersiveengineering/plate_constantan'})
    event.remove({id: 'create:pressing/compat/immersiveengineering/plate_electrum'})
    event.remove({id: 'create:pressing/compat/immersiveengineering/plate_steel'})
    event.remove({id: 'create:crushing/obsidian'})
    event.remove({id: 'create:milling/lily_of_the_valley'})
    event.remove({id: 'create:milling/compat/botania/white_petal'})
    event.remove({id: 'create:milling/white_tulip'})
    event.remove({id: 'create:milling/bone_meal'})
    event.remove({id: 'create:milling/compat/botania/light_gray_petal'})
    event.remove({id: 'create:milling/oxeye_daisy'})
    event.remove({id: 'create:milling/azure_bluet'})
    event.remove({id: 'create:milling/compat/botania/gray_petal'})
    event.remove({id: 'create:milling/charcoal'})
    event.remove({id: 'create:milling/coal'})
    event.remove({id: 'create:milling/wither_rose'})
    event.remove({id: 'create:milling/ink_sac'})
    event.remove({id: 'create:milling/compat/botania/black_petal'})
    event.remove({id: 'create:milling/cocoa_beans'})
    event.remove({id: 'create:milling/compat/botania/brown_petal'})
    event.remove({id: 'create:milling/red_tulip'})
    event.remove({id: 'create:milling/beetroot'})
    event.remove({id: 'create:milling/rose_bush'})
    event.remove({id: 'create:milling/poppy'})
    event.remove({id: 'create:milling/compat/botania/red_petal'})
    event.remove({id: 'create:milling/orange_tulip'})
    event.remove({id: 'create:milling/compat/botania/orange_petal'})
    event.remove({id: 'create:milling/torchflower'})
    event.remove({id: 'create:milling/compat/botania/yellow_petal'})
    event.remove({id: 'create:milling/sunflower'})
    event.remove({id: 'create:milling/dandelion'})
    event.remove({id: 'create:milling/compat/botania/lime_petal'})
    event.remove({id: 'create:milling/sea_pickle'})
    event.remove({id: 'create:milling/large_fern'})
    event.remove({id: 'create:milling/cactus'})
    event.remove({id: 'create:milling/fern'})
    event.remove({id: 'create:milling/compat/botania/green_petal'})
    event.remove({id: 'create:milling/pitcher_plant'})
    event.remove({id: 'create:milling/compat/botania/cyan_petal'})
    event.remove({id: 'create:milling/blue_orchid'})
    event.remove({id: 'create:milling/compat/botania/light_blue_petal'})
    event.remove({id: 'create:milling/compat/botania/blue_petal'})
    event.remove({id: 'create:milling/cornflower'})
    event.remove({id: 'create:milling/lapis_lazuli'})
    event.remove({id: 'create:milling/compat/botania/purple_petal'})
    event.remove({id: 'create:milling/lilac'})
    event.remove({id: 'create:milling/compat/botania/magenta_petal'})
    event.remove({id: 'create:milling/allium'})
    event.remove({id: 'create:milling/compat/botania/pink_petal'})
    event.remove({id: 'create:milling/pink_petals'})
    event.remove({id: 'create:milling/pink_tulip'})
    event.remove({id: 'create:milling/peony'})
    event.remove({id: 'create:milling/saddle'})

    // Copper Backtank
    event.replaceInput(
        {id: 'create:crafting/appliances/copper_backtank'},
        'minecraft:copper_block',
        '#forge:double_sheets/copper'
    )

    // Schematicannon
    event.replaceInput(
        {id: 'create:crafting/schematics/schematicannon'},
        'minecraft:smooth_stone',
        '#tfc:rock/smooth'
    )
    event.replaceInput(
        {id: 'create:crafting/schematics/schematicannon'},
        'minecraft:iron_block',
        '#forge:double_sheets/wrought_iron'
    )

    // Schematic Table
    event.replaceInput(
        {id: 'create:crafting/schematics/schematic_table'},
        'minecraft:smooth_stone',
        '#tfc:rock/smooth'
    )

    // Shaft
    event.remove({id: 'create:crafting/kinetics/shaft'})
    event.remove({id: 'create:cutting/andesite_alloy'})
    tfc.anvil(
        TFC.itemStackProvider.of('create:shaft').copyHeat().withCount(4),
        'create:andesite_alloy',
        [
            'hit_third_last',
            'draw_second_last',
            'upset_last'
        ]
    ).tier(2)
    event.custom({
        type: 'createaddition:rolling',
        input: {
            tag: 'forge:ingots/andesite_alloy'
        },
        result: {
            item: 'create:shaft',
            count: 6
        }
    })
    event.custom({
        type: 'railcraft:rolling',
        key: {
            A: {
                tag: 'forge:ingots/andesite_alloy'
            }
        },
        pattern: [
            'A',
            'A',
            'A'
        ],
        result: {
            item: 'create:shaft',
            count: 24
        }
    })

    // Cogwheel
    event.remove({id: 'create:crafting/kinetics/cogwheel'})
    event.remove({id: 'create:deploying/cogwheel'})
    event.shaped(
        Item.of('create:cogwheel', 4),
        [
            ' S ',
            'SGS',
            ' S '
        ],
        {
            S: 'create:shaft',
            G: 'buildcraftcore:gears/gear_wood'
        }
    )

    // Large Cogwheel
    event.remove({id: 'create:crafting/kinetics/large_cogwheel_from_little'})
    event.remove({id: 'create:crafting/kinetics/large_cogwheel'})
    event.remove({id: 'create:deploying/large_cogwheel'})
    event.shaped(
        Item.of('create:large_cogwheel', 4),
        [
            ' S ',
            'SGS',
            ' S '
        ],
        {
            S: 'create:cogwheel',
            G: 'buildcraftcore:gears/gear_wood'
        }
    )

    // Mechanical Press
    event.replaceInput(
        {id: 'create:crafting/kinetics/mechanical_press'},
        'minecraft:iron_block',
        '#forge:double_ingots/wrought_iron'
    )

    // Chute
    event.replaceInput(
        {id: 'create:crafting/kinetics/chute'},
        'minecraft:iron_ingot',
        '#forge:ingots/wrought_iron'
    )

    // Metal Bracket
    event.replaceInput(
        {id: 'create:crafting/kinetics/metal_bracket'},
        'minecraft:iron_ingot',
        '#forge:ingots/wrought_iron'
    )

    // Item Drain
    event.replaceInput(
        {id: 'create:crafting/kinetics/item_drain'},
        'minecraft:iron_bars',
        'tfc:metal/bars/wrought_iron'
    )

    // Spout
    event.replaceInput(
        {id: 'create:crafting/kinetics/spout'},
        'minecraft:dried_kelp',
        'tfc:food/dried_kelp'
    )

    //Steam Engine
    event.remove({id: 'create:crafting/kinetics/steam_engine'})
    event.shaped(
        Item.of('create:steam_engine'),
        [
            ' G ',
            'CAC',
            'DPD'
        ],
        {
            G: '#forge:plates/gold',
            C: '#forge:sheets/copper',
            A: '#forge:ingots/andesite_alloy',
            D: '#forge:double_ingots/copper',
            P: '#forge:gears/wrought_iron'
        }
    )

    // Controller Rail
    event.remove({id: 'create:crafting/kinetics/controller_rail'})
    event.shaped(
        Item.of('create:controller_rail', 8),
        [
            'R R',
            'RSR',
            'RTR'
        ],
        {
            R: 'railcraft:advanced_rail',
            S: 'railcraft:wooden_railbed',
            T: 'create:electron_tube'
        }
    )

    // Mechanical Drill
    event.remove({id: 'create:crafting/kinetics/mechanical_drill'})
    event.shaped(
        Item.of('create:mechanical_drill'),
        [
            'D',
            'A',
            'C'
        ],
        {
            D: 'immersiveengineering:drillhead_iron',
            A: '#forge:ingots/andesite_alloy',
            C: 'create:andesite_casing'
        }
    )

    // Mechanical Saw
    event.remove({id: 'create:crafting/kinetics/mechanical_saw'})
    event.shaped(
        Item.of('create:mechanical_saw'),
        [
            'D',
            'A',
            'C'
        ],
        {
            D: 'tfcreborn:iron_sawblade',
            A: '#forge:ingots/andesite_alloy',
            C: 'create:andesite_casing'
        }
    )

    // Redstone Contact
    event.replaceInput(
        {id: 'create:crafting/logistics/redstone_contact'},
        'minecraft:cobblestone',
        '#forge:cobblestone'
    )

    // Windmill Sail
    event.remove({id: 'create:crafting/kinetics/white_sail'})
    event.shaped(
        Item.of('create:white_sail', 2),
        [
            'SRS',
            'RCR',
            'SRS'
        ],
        {
            S: '#bsa:bindings/weak',
            R: '#forge:rods/wooden',
            C: 'farmersdelight:canvas'
        }
    )

    // Mechanical Crafter
    event.replaceInput(
        {id: 'create:crafting/kinetics/mechanical_crafter'},
        'minecraft:crafting_table',
        '#tfc:workbenches'
    )
    
    // Andesite Funnel
    event.replaceInput(
        {id: 'create:crafting/logistics/andesite_funnel'},
        'minecraft:dried_kelp',
        'tfc:food/dried_kelp'
    )

    // Brass Funnel
    event.replaceInput(
        {id: 'create:crafting/logistics/brass_funnel'},
        'minecraft:dried_kelp',
        'tfc:food/dried_kelp'
    )

    // Andesite Tunnel
    event.replaceInput(
        {id: 'create:crafting/logistics/andesite_tunnel'},
        'minecraft:dried_kelp',
        'tfc:food/dried_kelp'
    )

    // Brass Tunnel
    event.replaceInput(
        {id: 'create:crafting/logistics/brass_tunnel'},
        'minecraft:dried_kelp',
        'tfc:food/dried_kelp'
    )

    // Item Vault
    event.replaceInput(
        {id: 'create:crafting/kinetics/item_vault'},
        'minecraft:barrel',
        '#forge:chests'
    )

    // Item Hatch
    event.replaceInput(
        {id: 'create:crafting/logistics/item_hatch'},
        'minecraft:iron_trapdoor',
        'tfc:metal/trapdoor/wrought_iron'
    )
    
    // Packager
    event.replaceInput(
        {id: 'create:crafting/logistics/packager'},
        'minecraft:iron_ingot',
        '#forge:ingots/wrought_iron'
    )

    // White Postbox
    event.replaceInput(
        {id: 'create:crafting/logistics/white_postbox'},
        'minecraft:barrel',
        '#forge:chests'
    )

    // Redstone Requester
    event.replaceInput(
        {id: 'create:crafting/logistics/redstone_requester'},
        'minecraft:iron_ingot',
        '#forge:ingots/wrought_iron'
    )

    // Pulse Timer
    event.replaceInput(
        {id: 'create:crafting/logistics/pulse_timer'},
        'minecraft:amethyst_shard',
        '#forge:gems/amethyst'
    )

    // Rose Quartz
    event.remove({id: 'create:crafting/materials/rose_quartz'})
    event.custom({
        type: 'tfc:barrel_sealed',
        input_item: {
            ingredient: {
                tag: 'forge:gems/quartz'
            },
            count: 1
        },
        input_fluid: {
            ingredient: {
                tag: 'forge:redstone_acid'
            },
            amount: 2000
        },
        output_item: {
            item: 'create:rose_quartz'
        },
        duration: 8000
    }).id('rose_quartz')

       
    // Chocolate
    event.remove({id: 'create:mixing/chocolate'})
    event.custom({
            type: 'create:mixing',
            heatRequirement: 'heated',
            ingredients: [
                {
                    tag: 'tfc:sweetener'
                },
                {
                    item: 'firmalife:food/cocoa_beans'
                },
                {
                    amount: 250,
                    fluidTag: 'tfc:milks'
                }
            ],
            results: [
                {
                    amount: 250,
                    fluid: 'create:chocolate'
                }
            ]
        }
    )

    // Sweet Roll
    event.remove({id: 'create:filling/sweet_roll'})
    event.custom({
            type: 'create:filling',
            ingredients: [
                {
                    tag: 'tfc:foods/breads'
                },
                {
                    amount: 250,
                    fluidTag: 'tfc:milks'
                }
            ],
            results: [
                {
                item: 'create:sweet_roll'
                }
            ]
        }
    )

    // Chocolate Glazed Berries
    event.replaceInput(
        {id: 'create:filling/chocolate_glazed_berries'},
        'minecraft:sweet_berries',
        '#tfc:foods/berries'
    )

    // Chocolate Glazed Berries
    event.replaceInput(
        {id: 'create:filling/honeyed_apple'},
        'minecraft:apple',
        '#tfc:foods/apples'
    )

    // Crafting Blueprint
    event.replaceInput(
        {id: 'create:crafting/appliances/crafting_blueprint'},
        'minecraft:crafting_table',
        '#tfc:workbenches'
    )

    // Copper Diving Helmet
    event.remove({id: 'create:crafting/appliances/copper_diving_helmet'})
    event.shaped(
        'create:copper_diving_helmet',
        [
            'H',
            'G'
        ],
        {
            H: 'tfc:metal/helmet/copper',
            G: '#forge:glass'
        }
    )

    // Copper Diving Boots
    event.remove({id: 'create:crafting/appliances/copper_diving_boots'})
    event.shaped(
        'create:copper_diving_boots',
        [
            ' B ',
            'A A'
        ],
        {
            B: 'tfc:metal/boots/copper',
            A: '#forge:ingots/andesite_alloy'
        }
    )

    // Sand Paper
    event.remove({id: 'create:crafting/materials/sand_paper'})
    event.shapeless(
        Item.of('create:sand_paper'),
        [
            '#forge:paper',
            '#tfc:flux',
            '#forge:slimeballs',
            'tfc:sand/yellow',
            '#tfc:gem_powders'
        ]
    )

    // Red Sand Paper
    event.remove({id: 'create:crafting/materials/red_sand_paper'})
    event.shapeless(
        Item.of('create:red_sand_paper'),
        [
            '#forge:paper',
            '#tfc:flux',
            '#forge:slimeballs',
            'tfc:sand/red',
            '#tfc:gem_powders'
        ]
    )

    // Block of Industrial Iron
    event.remove({id: 'create:industrial_iron_block_from_ingots_iron_stonecutting'})
    event.stonecutting('2x create:industrial_iron_block', '#forge:ingots/wrought_iron')

    // Block of Weathered Iron
    event.remove({id: 'create:weathered_iron_block_from_ingots_iron_stonecutting'})
    event.stonecutting('2x create:weathered_iron_block', '#forge:ingots/wrought_iron')

    // Block of Zinc
    event.remove({id: 'create:crafting/materials/zinc_block_from_compacting'})
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 14400,
        input: {
            'base_ingredient': {
                tag: 'forge:ingots/zinc',
            },
            count: 9
        },
        mold: 'tfc_ie_addon:mold_block',
        result: {
            item: 'create:zinc_block'
        }
    })

    // Block of Zinc
    event.remove({id: 'create:crafting/materials/andesite_alloy_block'})
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 14400,
        input: {
            'base_ingredient': {
                tag: 'forge:ingots/andesite_alloy',
            },
            count: 9
        },
        mold: 'tfc_ie_addon:mold_block',
        result: {
            item: 'create:andesite_alloy_block'
        }
    })

    // Block of Brass
    event.remove({id: 'create:crafting/materials/brass_block_from_compacting'})
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 14400,
        input: {
            'base_ingredient': {
                tag: 'forge:ingots/brass',
            },
            count: 9
        },
        mold: 'tfc_ie_addon:mold_block',
        result: {
            item: 'create:brass_block'
        }
    })

    // Builders Tea
    event.remove({id: 'create:mixing/tea'})
    event.custom({
            type: 'create:mixing',
            heatRequirement: 'heated',
            ingredients: [
                {
                    tag: 'minecraft:leaves'
                },
                {
                    amount: 250,
                    fluidTag: 'tfc:hydrating'
                },
                {
                    amount: 250,
                    fluidTag: 'tfc:milks'
                }
            ],
            results: [
                {
                    amount: 500,
                    fluid: 'create:tea'
                }
            ]
        }
    )

    // Honey
    event.remove({id: 'create:mixing/honey'})
    event.custom({
            type: 'create:mixing',
            heatRequirement: 'heated',
            ingredients: [
                {
                    item: 'firmalife:raw_honey'
                }
            ],
            results: [
                {
                    amount: 250,
                    fluid: 'create:honey'
                }
            ]
        }
    )

    // Fluid Tank
    event.remove({id: 'create:crafting/kinetics/fluid_tank'})
    event.shaped(
        'create:fluid_tank',
        [
            'P',
            'G',
            'P'
        ],
        {
            P: '#forge:plates/copper',
            G: '#forge:glass'
        }
    )

    // Wood Pulp
    event.custom({
        type: 'tfc:barrel_sealed',
        input_item: {
            ingredient: {
                tag: 'forge:sawdust'
            },
            count: 4
        },
        input_fluid: {
            ingredient: {
                tag: 'tfc:hydrating'
            },
            ingredient: 'minecraft:water',
            amount: 250
        },
        output_item: {
            item: 'create:pulp'
        },
        duration: 8000
    }).id('wood_pulp')
    event.custom({
        type: 'create:mixing',
        ingredients: [
            {
            tag: 'forge:sawdust',
            count: 4
            },
            {
                fluidTag: 'tfc:any_fresh_water',
                amount: 250,
                nbt: {}
            }
        ],
        results: [
            {
                item: 'create:pulp'
            },
            {
                item: 'create:pulp',
                chance: 0.25
            }
        ]
    })

    // Precision Mechanism
    event.remove({id: 'create:sequenced_assembly/precision_mechanism'})
    event.custom({
        type: 'create:sequenced_assembly',
        ingredient: {
            tag: 'forge:plates/gold'
        },
        loops: 5,
        results: [
            {
                chance: 120.0,
                item: 'create:precision_mechanism'
            },
            {
                chance: 8.0,
                item: 'tfc:metal/rod/gold'
            },
            {
                chance: 8.0,
                item: 'create:andesite_alloy'
            },
            {
                chance: 5.0,
                item: 'create:cogwheel'
            },
            {
                chance: 3.0,
                item: 'tfcreborn:metal/nugget/gold'
            },
            {
                chance: 2.0,
                item: 'create:shaft'
            },
            {
                item: 'tfcreborn:metal/nugget/brass'
            }
        ],
          sequence: [
            {
                type: 'create:deploying',
                ingredients: [
                    {
                        item: 'create:incomplete_precision_mechanism'
                    },
                    {
                        item: 'create:cogwheel'
                    }
                ],
                results: [
                    {
                        item: 'create:incomplete_precision_mechanism'
                    }
                ]
            },
            {
                type: 'create:deploying',
                ingredients: [
                    {
                        item: 'create:incomplete_precision_mechanism'
                    },
                    {
                        item: 'tfc:metal/rod/gold'
                    }
                ],
                results: [
                    {
                        item: 'create:incomplete_precision_mechanism'
                    }
                ]
            },
            {
                type: 'create:deploying',
                ingredients: [
                    {
                        item: 'create:incomplete_precision_mechanism'
                    },
                    {
                        item: 'tfc:brass_mechanisms'
                    }
                ],
                results: [
                    {
                        item: 'create:incomplete_precision_mechanism'
                    }
                ]
            }
        ],
        transitionalItem: {
            item: 'create:incomplete_precision_mechanism'
        }
    })

    // Andesite Alloy
    event.custom({
        type: 'immersiveengineering:arc_furnace',
        energy: 51200,
        input: {
            base_ingredient: {
                tag: 'forge:ingots/andesite',
            },
            count: 19
        },
        additives: [
            {
                base_ingredient: {
                    tag: 'forge:ingots/zinc',
                },
            }
        ],
        results: [
            {
                base_ingredient: {
                    item: 'create:andesite_alloy'
                },
                count: 20
            }
        ],
        secondaries: [],
        time: 100
    })
    event.custom({
        type: 'immersiveengineering:arc_furnace',
        energy: 51200,
        input: {
            base_ingredient: {
                tag: 'forge:ingots/andesite',
            },
            count: 19
        },
        additives: [
            {
                base_ingredient: {
                    tag: 'forge:ingots/cast_iron',
                },
            }
        ],
        results: [
            {
                base_ingredient: {
                    item: 'create:andesite_alloy'
                },
                count: 20
            }
        ],
        secondaries: [],
        time: 100
    })

    // Rotation Speed Controller
    event.remove({id: 'create:crafting/kinetics/rotation_speed_controller'})
    event.shaped(
        'create:rotation_speed_controller',
        [
            'M',
            'F',
            'S'
        ],
        {
            M: 'tfc:brass_mechanisms',
            F: 'create:brass_casing',
            S: 'create:shaft'
        }
    )

    // Cardboard
    event.remove({id: 'create:pressing/cardboard'})
    event.custom({
        type: 'vintage:hammering',
        hammerBlows: 5,
        ingredients: [
            {
                item: 'tfc:unrefined_paper'
            }
        ],
        results: [
            {
                item: 'create:cardboard'
            }
        ]
    })
    event.custom({
        type: 'tfc:anvil',
        input: {
            item: 'tfc:unrefined_paper'
        },
        result: {
            item: 'create:cardboard'
        },
        tier: 0,
        rules: [
            'hit_any',
            'hit_any',
            'hit_any'
        ],
        "apply_forging_bonus": false
    })

    // Engineers Goggles
    event.remove({id: 'create:crafting/kinetics/goggles'})
    event.shaped(
        Item.of('create:goggles'),
        [
            ' S ',
            'LGL'
        ],
        {
            S: '#forge:string',
            L: 'tfc:lens',
            G: '#forge:rods/brass'
        }
    )
})