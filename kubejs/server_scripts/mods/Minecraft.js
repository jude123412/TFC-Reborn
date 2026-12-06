TFCEvents.data(event => {

    // Iron Bars
    event.itemHeat('minecraft:iron_bars', 2.857 / 4, 921, 1228)
})

ServerEvents.recipes(event => {
    const tfc = event.recipes.tfc
    const botania = event.recipes.botania

    // Recipe Removal
    event.remove({id: 'minecraft:crafting_table'})
    event.remove({id: 'minecraft:heavy_weighted_pressure_plate'})
    event.remove({id: 'minecraft:chain'})
    event.remove({id: 'minecraft:iron_bars'})
    event.remove({id: 'minecraft:dye_white_wool'})
    event.remove({id: 'minecraft:dye_light_gray_wool'})
    event.remove({id: 'minecraft:dye_gray_wool'})
    event.remove({id: 'minecraft:dye_black_wool'})
    event.remove({id: 'minecraft:dye_brown_wool'})
    event.remove({id: 'minecraft:dye_red_wool'})
    event.remove({id: 'minecraft:dye_orange_wool'})
    event.remove({id: 'minecraft:dye_yellow_wool'})
    event.remove({id: 'minecraft:dye_lime_wool'})
    event.remove({id: 'minecraft:dye_green_wool'})
    event.remove({id: 'minecraft:dye_cyan_wool'})
    event.remove({id: 'minecraft:dye_light_blue_wool'})
    event.remove({id: 'minecraft:dye_blue_wool'})
    event.remove({id: 'minecraft:dye_purple_wool'})
    event.remove({id: 'minecraft:dye_magenta_wool'})
    event.remove({id: 'minecraft:dye_pink_wool'})
    event.remove({id: 'minecraft:white_terracotta'})
    event.remove({id: 'minecraft:light_gray_terracotta'})
    event.remove({id: 'minecraft:gray_terracotta'})
    event.remove({id: 'minecraft:black_terracotta'})
    event.remove({id: 'minecraft:brown_terracotta'})
    event.remove({id: 'minecraft:red_terracotta'})
    event.remove({id: 'minecraft:orange_terracotta'})
    event.remove({id: 'minecraft:yellow_terracotta'})
    event.remove({id: 'minecraft:lime_terracotta'})
    event.remove({id: 'minecraft:green_terracotta'})
    event.remove({id: 'minecraft:cyan_terracotta'})
    event.remove({id: 'minecraft:light_blue_terracotta'})
    event.remove({id: 'minecraft:blue_terracotta'})
    event.remove({id: 'minecraft:purple_terracotta'})
    event.remove({id: 'minecraft:magenta_terracotta'})
    event.remove({id: 'minecraft:pink_terracotta'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.white_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.light_gray_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.gray_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.black_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.brown_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.red_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.orange_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.yellow_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.lime_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.green_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.cyan_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.light_blue_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.blue_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.purple_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.magenta_shulker_box'})
    event.remove({id: 'minecraft:jei.shulker.color.block.minecraft.pink_shulker_box'})
    event.remove({id: 'minecraft:dye_white_bed'})
    event.remove({id: 'minecraft:dye_light_gray_bed'})
    event.remove({id: 'minecraft:dye_gray_bed'})
    event.remove({id: 'minecraft:dye_black_bed'})
    event.remove({id: 'minecraft:dye_brown_bed'})
    event.remove({id: 'minecraft:dye_red_bed'})
    event.remove({id: 'minecraft:dye_orange_bed'})
    event.remove({id: 'minecraft:dye_yellow_bed'})
    event.remove({id: 'minecraft:dye_lime_bed'})
    event.remove({id: 'minecraft:dye_green_bed'})
    event.remove({id: 'minecraft:dye_cyan_bed'})
    event.remove({id: 'minecraft:dye_light_blue_bed'})
    event.remove({id: 'minecraft:dye_blue_bed'})
    event.remove({id: 'minecraft:dye_purple_bed'})
    event.remove({id: 'minecraft:dye_magenta_bed'})
    event.remove({id: 'minecraft:dye_pink_bed'})
    event.remove({id: 'minecraft:raw_iron_block'})
    event.remove({id: 'minecraft:raw_copper_block'})
    event.remove({id: 'minecraft:raw_gold_block'})
    event.remove({id: 'minecraft:smithing_table'})
    event.remove({id: 'minecraft:blast_furnace'})
    event.remove({id: 'minecraft:cauldron'})
    event.remove({id: 'minecraft:beehive'})
    event.remove({id: 'minecraft:armor_stand'})
    event.remove({id: 'minecraft:tripwire_hook'})
    event.remove({id: 'minecraft:daylight_detector'})
    event.remove({id: 'minecraft:piston'})
    event.remove({id: 'minecraft:hopper'})
    event.remove({id: 'minecraft:observer'})
    event.remove({id: 'minecraft:minecart'})
    event.remove({id: 'minecraft:furnace_minecart'})
    event.remove({id: 'minecraft:shears'})
    event.remove({id: 'minecraft:golden_carrot'})
    event.remove({id: 'minecraft:dried_kelp'})
    event.remove({id: 'create:milling/saddle'})
    event.remove({id: 'minecraft:brick'})
    event.remove({id: 'minecraft:cake'})
    event.remove({id: 'minecraft:paper'})
    event.remove({id: 'minecraft:iron_ingot_from_blasting_raw_iron'})
    event.remove({id: 'minecraft:iron_ingot_from_smelting_iron_ore'})
    event.remove({id: 'minecraft:iron_ingot_from_smelting_raw_iron'})
    event.remove({id: 'minecraft:iron_ingot_from_smelting_deepslate_iron_ore'})
    event.remove({id: 'minecraft:iron_ingot_from_blasting_deepslate_iron_ore'})
    event.remove({id: 'minecraft:iron_ingot_from_blasting_iron_ore'})
    event.remove({id: 'minecraft:copper_ingot_from_waxed_copper_block'})
    event.remove({id: 'minecraft:copper_ingot'})
    event.remove({id: 'minecraft:copper_ingot_from_blasting_copper_ore'})
    event.remove({id: 'minecraft:copper_ingot_from_blasting_deepslate_copper_ore'})
    event.remove({id: 'minecraft:copper_ingot_from_blasting_raw_copper'})
    event.remove({id: 'minecraft:copper_ingot_from_smelting_deepslate_copper_ore'})
    event.remove({id: 'minecraft:copper_ingot_from_smelting_raw_copper'})
    event.remove({id: 'minecraft:copper_ingot_from_smelting_copper_ore'})
    event.remove({id: 'minecraft:gold_ingot_from_blasting_raw_gold'})
    event.remove({id: 'minecraft:gold_ingot_from_blasting_nether_gold_ore'})
    event.remove({id: 'minecraft:gold_ingot_from_blasting_gold_ore'})
    event.remove({id: 'minecraft:gold_ingot_from_blasting_deepslate_gold_ore'})
    event.remove({id: 'minecraft:gold_ingot_from_smelting_nether_gold_ore'})
    event.remove({id: 'minecraft:gold_ingot_from_smelting_deepslate_gold_ore'})
    event.remove({id: 'minecraft:gold_ingot_from_smelting_raw_gold'})
    event.remove({id: 'minecraft:gold_ingot_from_smelting_gold_ore'})
    event.remove({id: 'minecraft:nether_brick'})
    event.remove({id: 'minecraft:lead_ingot_from_blasting_lead_ore'})
    event.remove({id: 'minecraft:lead_ingot_from_blasting_lead_raw'})
    event.remove({id: 'minecraft:lead_ingot_from_blasting_deepslate_lead_ore'})
    event.remove({id: 'minecraft:lead_ingot_from_smelting_deepslate_lead_ore'})
    event.remove({id: 'minecraft:nickel_ingot_from_blasting_nickel_raw'})
    event.remove({id: 'minecraft:nickel_ingot_from_blasting_deepslate_nickel_ore'})
    event.remove({id: 'minecraft:nickel_ingot_from_blasting_nickel_ore'})
    event.remove({id: 'minecraft:nickel_ingot_from_smelting_nickel_ore'})
    event.remove({id: 'minecraft:nickel_ingot_from_smelting_nickel_raw'})
    event.remove({id: 'minecraft:nickel_ingot_from_smelting_deepslate_nickel_ore'})
    event.remove({id: 'minecraft:silver_ingot_from_blasting_deepslate_silver_ore'})
    event.remove({id: 'minecraft:silver_ingot_from_blasting_silver_ore'})
    event.remove({id: 'minecraft:silver_ingot_from_blasting_silver_raw'})
    event.remove({id: 'minecraft:silver_ingot_from_smelting_silver_raw'})
    event.remove({id: 'minecraft:silver_ingot_from_smelting_silver_ore'})
    event.remove({id: 'minecraft:silver_ingot_from_smelting_deepslate_silver_ore'})
    event.remove({id: 'minecraft:tin_ingot_from_blasting_tin_ore'})
    event.remove({id: 'minecraft:tin_ingot_from_blasting_deepslate_tin_ore'})
    event.remove({id: 'minecraft:tin_ingot_from_blasting_tin_raw'})
    event.remove({id: 'minecraft:tin_ingot_from_smelting_deepslate_tin_ore'})
    event.remove({id: 'minecraft:tin_ingot_from_smelting_tin_raw'})
    event.remove({id: 'minecraft:tin_ingot_from_smelting_tin_ore'})
    event.remove({id: 'minecraft:zinc_ingot_from_blasting_zinc_ore'})
    event.remove({id: 'minecraft:zinc_ingot_from_blasting_zinc_raw'})
    event.remove({id: 'minecraft:zinc_ingot_from_blasting_deepslate_zinc_ore'})
    event.remove({id: 'minecraft:zinc_ingot_from_smelting_zinc_raw'})
    event.remove({id: 'minecraft:zinc_ingot_from_smelting_deepslate_zinc_ore'})
    event.remove({id: 'minecraft:zinc_ingot_from_smelting_zinc_ore'})
    event.remove({id: 'minecraft:lead_ingot_from_smelting_lead_ore'})
    event.remove({id: 'minecraft:lead_ingot_from_smelting_lead_raw'})
    event.remove({id: 'minecraft:iron_nugget'})
    event.remove({id: 'minecraft:iron_nugget_from_blasting'})
    event.remove({id: 'minecraft:iron_nugget_from_smelting'})
    event.remove({id: 'minecraft:gold_nugget'})
    event.remove({id: 'minecraft:gold_nugget_from_blasting'})
    event.remove({id: 'minecraft:gold_nugget_from_smelting'})
    event.remove({id: 'minecraft:neutron_nugget'})
    event.remove({id: 'minecraft:iron_ingot_from_nuggets'})
    event.remove({id: 'minecraft:gold_ingot_from_nuggets'})
    event.remove({id: 'minecraft:neutron_ingot_from_nuggets'})
    event.remove({id: 'minecraft:infinity_ingot_from_infinity_nugget'})
    event.remove({id: 'minecraft:white_dye_from_lily_of_the_valley'})
    event.remove({id: 'minecraft:light_gray_dye_from_azure_bluet'})
    event.remove({id: 'minecraft:light_gray_dye_from_oxeye_daisy'})
    event.remove({id: 'minecraft:light_gray_dye_from_white_tulip'})
    event.remove({id: 'minecraft:black_dye_from_wither_rose'})
    event.remove({id: 'minecraft:brown_dye'})
    event.remove({id: 'minecraft:red_dye_from_beetroot'})
    event.remove({id: 'minecraft:red_dye_from_poppy'})
    event.remove({id: 'minecraft:red_dye_from_rose_bush'})
    event.remove({id: 'minecraft:red_dye_from_tulip'})
    event.remove({id: 'minecraft:orange_dye_from_orange_tulip'})
    event.remove({id: 'minecraft:orange_dye_from_torchflower'})
    event.remove({id: 'minecraft:yellow_dye_from_dandelion'})
    event.remove({id: 'minecraft:yellow_dye_from_sunflower'})
    event.remove({id: 'minecraft:lime_dye_from_smelting'})
    event.remove({id: 'minecraft:green_dye'})
    event.remove({id: 'minecraft:cyan_dye_from_pitcher_plant'})
    event.remove({id: 'minecraft:light_blue_dye_from_blue_orchid'})
    event.remove({id: 'minecraft:blue_dye_from_cornflower'})
    event.remove({id: 'minecraft:blue_dye'})
    event.remove({id: 'minecraft:magenta_dye_from_allium'})
    event.remove({id: 'minecraft:magenta_dye_from_lilac'})
    event.remove({id: 'minecraft:pink_dye_from_pink_petals'})
    event.remove({id: 'minecraft:pink_dye_from_peony'})
    event.remove({id: 'minecraft:pink_dye_from_pink_tulip'})
    event.remove({id: 'minecraft:sugar_from_honey_bottle'})

    // Elytra
    tfc.welding(
        TFC.itemStackProvider.of('minecraft:elytra'),
        Ingredient.of('kubejs:elytra/left_wing'),
        Ingredient.of('kubejs:elytra/right_wing'),
        3
    )

    // Obsidian
    event.shaped(
        Item.of('minecraft:obsidian'),
        [
            'OO',
            'OO'
        ],
        {
            O: 'bsa:obsidian'
        }
    )

    // Book Shelf
    event.shapeless(
        Item.of('minecraft:bookshelf'),
        [
            '#tfc:bookshelves',
            '3x #tfc:books'
        ]
    )

    // Heart of the Sea
    event.shaped(
        Item.of('minecraft:heart_of_the_sea'), 
        [
            'FKF',
            'SQS',
            'FKF'
        ],
        {
            F: '#minecraft:fishes',
            K: '#tfc:plants/kelp',
            Q: 'tfc:gem/opal',
            S: '#forge:sheets/bismuth'
        }
    )

    // Nautilus Shell
    event.shaped(
        Item.of('minecraft:nautilus_shell'), 
        [
            ' H ',
            'HRH',
            'MH '
        ],
        {
            H: 'tfc:ore/halite',
            M: 'tfc:groundcover/mollusk',
            R: '#forge:rods/bismuth'
        }
    )

    // Stonecutter
    event.remove({id: 'minecraft:stonecutter'})
    event.shaped(
        Item.of('minecraft:stonecutter'), 
        [
            ' P ',
            'PIP',
            'SSS'
        ],
        {
            P: '#forge:plates/wrought_iron',
            I: '#forge:ingots/wrought_iron',
            S: '#tfc:rock/raw'
        }
    )

    // Cartogrophy Table
    event.remove({id: 'minecraft:cartography_table'})
    event.shaped(
        Item.of('minecraft:cartography_table'), 
        [
            'PP',
            'CS'
        ],
        {
            P: '#forge:paper',
            C: '#tfc:workbenches',
            S: '#forge:sheets/wrought_iron'
        }
    )

    // Fletching Table
    event.shaped(
        Item.of('minecraft:fletching_table'), 
        [
            'BA',
            'CS'
        ],
        {
            B: '#forge:tools/bows',
            A: '#minecraft:arrows',
            C: '#tfc:workbenches',
            S: '#forge:sheets/wrought_iron'
        }
    )

    // Grindstone
    event.replaceInput(
        {id: 'minecraft:grindstone'},
        'minecraft:stone_slab',
        '#tfc:handstone'
    )

    // Banner Loom
    event.remove({id: 'tfc:crafting/vanilla/loom'})
    event.shaped(
        Item.of('minecraft:loom'), 
        [
            'BB',
            'CS'
        ],
        {
            B: '#forge:string',
            C: '#tfc:workbenches',
            S: '#forge:sheets/wrought_iron'
        }
    )

    // Anvil
    event.shaped(
        Item.of('minecraft:anvil'), 
        [
            'DDD',
            ' I ',
            'III'
        ],
        {
            D: '#forge:double_ingots/wrought_iron',
            I: '#forge:ingots/wrought_iron'
        }
    )

    // Brewing Stand
    event.remove({id: 'minecraft:brewing_stand'})
    event.shaped(
        Item.of('minecraft:brewing_stand'), 
        [
            'PBP',
            ' B ',
            'CCC'
        ],
        {
            P: '#forge:plates/wrought_iron',
            B: '#forge:rods/blaze',
            C: '#forge:cobblestone'
        }
    )

    
    // Loadstone
    event.remove({id: 'minecraft:lodestone'})
    event.shaped(
        Item.of('minecraft:lodestone'), 
        [
            'SPS',
            'PIP',
            'SPS'
        ],
        {
            S: '#forge:stone_bricks',
            P: '#forge:plates/steel',
            I: '#forge:gems'
        }
    )

    // Calibrated Sculk Sensor
    event.remove({id: 'minecraft:calibrated_sculk_sensor'})
    event.shapeless(
        Item.of('minecraft:calibrated_sculk_sensor'),
        [
            '#forge:gems/amethyst',
            '#forge:gems/amethyst',
            '#forge:gems/amethyst',
            'minecraft:sculk_sensor'
        ]
    )

    // Powered Rail
    event.remove({id: 'tfc:crafting/vanilla/redstone/powered_rail'})
    event.shapeless(
        Item.of('minecraft:powered_rail'),
        [
            'railcraft:booster_track_kit',
            'minecraft:rail'
        ]
    )

    // Detector Rail
    event.remove({id: 'minecraft:detector_rail'})
    event.remove({id: 'tfc:crafting/vanilla/redstone/detector_rail'})
    event.remove({id: 'tfc:crafting/vanilla/redstone/steel_detector_rail'})
    event.shapeless(
        Item.of('minecraft:detector_rail'),
        [
            'railcraft:detector_track_kit',
            'minecraft:rail'
        ]
    )

    // Activator Rail
    event.remove({id: 'minecraft:activator_rail'})
    event.remove({id: 'tfc:crafting/vanilla/redstone/activator_rail'})
    event.remove({id: 'tfc:crafting/vanilla/redstone/steel_activator_rail'})
    event.shapeless(
        Item.of('minecraft:activator_rail'),
        [
            'railcraft:activator_track_kit',
            'minecraft:rail'
        ]
    )

    // Amethyst
    event.shapeless(
        Item.of('minecraft:amethyst_shard'),
        [
            'tfc:gem/amethyst',
            '#create:sandpaper'
        ]
    ).damageIngredient('#create:sandpaper')

    // Netherite Shovel
    event.remove({id: 'minecraft:netherite_shovel_smithing'})
    event.smithing(
        'minecraft:netherite_shovel',
        'minecraft:netherite_upgrade_smithing_template',
        'tfc:metal/shovel/black_steel',
        'minecraft:netherite_ingot'
    )
    

    // Netherite Pickaxe
    event.remove({id: 'minecraft:netherite_pickaxe_smithing'})
    event.smithing(
        'minecraft:netherite_pickaxe',
        'minecraft:netherite_upgrade_smithing_template',
        'tfc:metal/pickaxe/black_steel',
        'minecraft:netherite_ingot'
    )

    // Netherite Axe
    event.remove({id: 'minecraft:netherite_axe_smithing'})
    event.smithing(
        'minecraft:netherite_axe',
        'minecraft:netherite_upgrade_smithing_template',
        'tfc:metal/axe/black_steel',
        'minecraft:netherite_ingot'
    )

    // Netherite Hoe
    event.remove({id: 'minecraft:netherite_hoe_smithing'})
    event.smithing(
        'minecraft:netherite_hoe',
        'minecraft:netherite_upgrade_smithing_template',
        'tfc:metal/hoe/black_steel',
        'minecraft:netherite_ingot'
    )

    // Netherite Sword
    event.remove({id: 'minecraft:netherite_sword_smithing'})
    event.smithing(
        'minecraft:netherite_sword',
        'minecraft:netherite_upgrade_smithing_template',
        'tfc:metal/sword/black_steel',
        'minecraft:netherite_ingot'
    )

    // Netherite Helmet
    event.remove({id: 'minecraft:netherite_helmet_smithing'})
    event.smithing(
        'minecraft:netherite_helmet',
        'minecraft:netherite_upgrade_smithing_template',
        'tfc:metal/helmet/black_steel',
        'minecraft:netherite_ingot'
    )

    // Netherite Chestplate
    event.remove({id: 'minecraft:netherite_chestplate_smithing'})
    event.smithing(
        'minecraft:netherite_chestplate',
        'minecraft:netherite_upgrade_smithing_template',
        'tfc:metal/chestplate/black_steel',
        'minecraft:netherite_ingot'
    )

    // Netherite Leggings
    event.remove({id: 'minecraft:netherite_leggings_smithing'})
    event.smithing(
        'minecraft:netherite_leggings',
        'minecraft:netherite_upgrade_smithing_template',
        'tfc:metal/greaves/black_steel',
        'minecraft:netherite_ingot'
    )

    // Netherite Boots
    event.remove({id: 'minecraft:netherite_boots_smithing'})
    event.smithing(
        'minecraft:netherite_boots',
        'minecraft:netherite_upgrade_smithing_template',
        'tfc:metal/boots/black_steel',
        'minecraft:netherite_ingot'
    )

    // Block of Iron
    event.remove({id: 'minecraft:iron_block'})
    event.remove({id: 'minecraft:iron_ingot_from_iron_block'})
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 14400,
        input: {
            'base_ingredient': {
                tag: 'forge:ingots/wrought_iron',
            },
            count: 9
        },
        mold: 'tfc_ie_addon:mold_block',
        result: {
            item: 'minecraft:iron_block'
        }
    })

    // Block of Gold
    event.remove({id: 'minecraft:gold_block'})
    event.remove({id: 'minecraft:gold_ingot_from_gold_block'})
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 14400,
        input: {
            'base_ingredient': {
                tag: 'forge:ingots/gold',
            },
            count: 9
        },
        mold: 'tfc_ie_addon:mold_block',
        result: {
            item: 'minecraft:gold_block'
        }
    })

    // Block of Netherite
    event.remove({id: 'minecraft:netherite_block'})
    event.remove({id: 'minecraft:netherite_ingot_from_netherite_block'})
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 14400,
        input: {
            'base_ingredient': {
                tag: 'forge:ingots/netherite',
            },
            count: 9
        },
        mold: 'tfc_ie_addon:mold_block',
        result: {
            item: 'minecraft:netherite_block'
        }
    })

    // Block of Copper
    event.remove({id: 'minecraft:copper_block'})
    event.custom({
        type: 'immersiveengineering:metal_press',
        energy: 14400,
        input: {
            'base_ingredient': {
                tag: 'forge:ingots/copper',
            },
            count: 9
        },
        mold: 'tfc_ie_addon:mold_block',
        result: {
            item: 'minecraft:copper_block'
        }
    })

    // Dried Kelp Block
    event.replaceInput(
        {id: 'minecraft:dried_kelp_block'},
        'minecraft:dried_kelp',
        'tfc:food/dried_kelp'
    )

    // Glass Bottle
    event.shapeless('minecraft:glass_bottle', [
        '#tfc:glass_bottles'
    ])

    // Barrel
    event.shaped(
        Item.of('minecraft:barrel'), 
        [
            'PLP',
            'S S',
            'PLP'
        ],
        {
            P: '#minecraft:planks',
            L: '#tfc:lumber',
            S: '#forge:plates/wrought_iron'
        }
    )

    // Granite
    event.remove({id: 'minecraft:granite'})
    event.custom({
        type: 'botania:pure_daisy',
        input: {
            type: 'block',
            block: 'tfc:rock/raw/granite'
        },
        output: {
            name: 'minecraft:granite'
        }
    })

    // Diorite
    event.remove({id: 'minecraft:diorite'})
    event.custom({
        type: 'botania:pure_daisy',
        input: {
            type: 'block',
            block: 'tfc:rock/raw/diorite'
        },
        output: {
            name: 'minecraft:diorite'
        }
    })

    // Andesite
    event.remove({id: 'minecraft:andesite'})
    event.custom({
        type: 'botania:pure_daisy',
        input: {
            type: 'block',
            block: 'tfc:rock/raw/andesite'
        },
        output: {
            name: 'minecraft:andesite'
        }
    })

    // Deepslate
    event.remove({id: 'minecraft:andesite'})
    event.custom({
        type: 'botania:pure_daisy',
        input: {
            type: 'block',
            block: 'tfc:rock/raw/basalt'
        },
        output: {
            name: 'minecraft:deepslate'
        }
    })

    // Iron Bars
    event.custom({
        type: 'tfc:anvil',
        input: {
            item: 'tfc:metal/sheet/cast_iron'
        },
        result: {
            item: 'minecraft:iron_bars',
            count: 8
        },
        tier: 3,
        rules: [
            'upset_last',
            'punch_second_last',
            'punch_third_last'
        ],
        "apply_forging_bonus": false
    })
    event.custom({
        type: 'tfc:anvil',
        input: {
            item: 'tfc:metal/double_sheet/cast_iron'
        },
        result: {
            item: 'minecraft:iron_bars',
            count: 16
        },
        tier: 3,
        rules: [
            'upset_last',
            'punch_second_last',
            'punch_third_last'
        ],
        "apply_forging_bonus": false
    })

    // Molten Andesite
    tfc.heating('minecraft:iron_bars', 1535)
        .resultFluid(Fluid.of('tfc:metal/cast_iron', 25))

    // Fermented Spider Eye
    event.custom({
        type: 'createdieselgenerators:basin_fermenting',
        ingredients: [
            {
                item: 'minecraft:spider_eye'
            },
            {
                tag: 'tfc:sweetener'
            },
            {
                fluidTag: 'tfc:any_fresh_water',
                amount: 50
            }
        ],
        processingTime: 400,
        results: [
            {
                fluid: 'immersiveengineering:ethanol',
                amount: 50
            }
        ]
    })

    // TNT
    event.remove({id: 'minecraft:tnt'})
    event.shaped(
        Item.of('minecraft:tnt'),
        [
            'NSN',
            'PNP',
            'NPN'
        ],
        {
            N: 'kubejs:powder/nitrated_blasting_mixture',
            S: '#bsa:bindings/strong',
            P: '#forge:paper'
        }
    )

    // Hopper
    event.custom({
        type: 'tfc:anvil',
        input: {
            tag: 'forge:double_sheets/lead'
        },
        result: {
            item: 'minecraft:hopper'
        },
        tier: 2,
        rules: [
            'bend_third_last',
            'bend_second_last',
            'hit_last'
        ],
        "apply_forging_bonus": false
    })
    event.custom({
        type: 'tfc:anvil',
        input: {
            tag: 'forge:double_sheets/wrought_iron'
        },
        result: {
            item: 'minecraft:hopper'
        },
        tier: 3,
        rules: [
            'bend_third_last',
            'bend_second_last',
            'hit_last'
        ],
        "apply_forging_bonus": false
    })
    event.custom({
        type: 'tfc:anvil',
        input: {
            tag: 'forge:double_sheets/steel'
        },
        result: {
            item: 'minecraft:hopper',
            count: 2
        },
        tier: 4,
        rules: [
            'bend_third_last',
            'bend_second_last',
            'hit_last'
        ],
        "apply_forging_bonus": false
    })
    event.custom({
        type: 'tfc:anvil',
        input: {
            tag: 'forge:double_sheets/black_steel'
        },
        result: {
            item: 'minecraft:hopper',
            count: 4
        },
        tier: 4,
        rules: [
            'bend_third_last',
            'bend_second_last',
            'hit_last'
        ],
        "apply_forging_bonus": false
    })

    // White Dye
    global.simpleCrushingRecipe(
        event, 
        '#tfc:makes_white_dye', 
        'minecraft:white_dye', 
        1, 
        2
    )

    // Light Gray Dye
    global.simpleCrushingRecipe(
        event, 
        '#tfc:makes_light_gray_dye', 
        'minecraft:light_gray_dye', 
        1, 
        2
    )

    // Gray Dye
    global.simpleCrushingRecipe(
        event,
        '#tfc:makes_gray_dye',
        'minecraft:gray_dye',
        1,
        2
    )

    // Black Dye
    global.simpleCrushingRecipe(
        event,
        '#tfc:makes_black_dye',
        'minecraft:black_dye',
        1,
        2
    )

    // Brown Dye
    global.simpleCrushingRecipe(
        event,
        '#tfc:makes_brown_dye',
        'minecraft:brown_dye',
        1,
        2
    )

    // Red Dye
    global.simpleCrushingRecipe(
        event,
        '#tfc:makes_red_dye',
        'minecraft:red_dye',
        1,
        2
    )

    // Orange Dye
    global.simpleCrushingRecipe(
        event,
        '#tfc:makes_orange_dye',
        'minecraft:orange_dye',
        1,
        2
    )

    // Yellow Dye
    global.simpleCrushingRecipe(
        event,
        '#tfc:makes_yellow_dye',
        'minecraft:yellow_dye',
        1,
        2
    )

    // Lime Dye
    global.simpleCrushingRecipe(
        event,
        '#tfc:makes_lime_dye',
        'minecraft:lime_dye',
        1,
        2
    )

    // Green Dye
    global.simpleCrushingRecipe(
        event,
        '#tfc:makes_green_dye',
        'minecraft:green_dye',
        1,
        2
    )

    // Cyan Dye
    global.simpleCrushingRecipe(
        event,
        '#tfc:makes_cyan_dye',
        'minecraft:cyan_dye',
        1,
        2
    )

    // Light Blue Dye
    global.simpleCrushingRecipe(
        event,
        '#tfc:makes_light_blue_dye',
        'minecraft:light_blue_dye',
        1,
        2
    )

    // Blue Dye
    global.simpleCrushingRecipe(
        event,
        '#tfc:makes_blue_dye',
        'minecraft:blue_dye',
        1,
        2
    )

    // Purple Dye
    global.simpleCrushingRecipe(
        event,
        '#tfc:makes_purple_dye',
        'minecraft:purple_dye',
        1,
        2
    )

    // Magenta Dye
    global.simpleCrushingRecipe(
        event,
        '#tfc:makes_magenta_dye',
        'minecraft:magenta_dye',
        1,
        2
    )

    // Pink Dye
    global.simpleCrushingRecipe(
        event,
        '#tfc:makes_pink_dye',
        'minecraft:pink_dye',
        1,
        2
    )

    // Honey Bottle
    event.shapeless(
        Item.of('minecraft:honey_bottle'), 
        [
            'minecraft:glass_bottle',
            'firmalife:raw_honey'
        ]
    )
})