StartupEvents.registry('block', event => {

    // Block of Coal Coke
    event.create('tfcreborn:coal_coke_block')
        .textureAll('tfcreborn:block/coal_coke')
        .stoneSoundType()
        .hardness(5)
        .resistance(6)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
        .tagItem('tfc:forge_fuel')
        .tagItem('rosia:fire_box_fuel')
        .tagItem('forge:storage_blocks')
        .tagItem('forge:storage_blocks/coal_coke')

    // Unfired Insulator
    event.create('tfcreborn:insulator/unfired_ceramic')
        .model('tfcreborn:block/insulator/unfired_ceramic')
        .gravelSoundType()
        .hardness(0.6)
        .resistance(0.5)
        .fullBlock(false)
        .notSolid()
        .box(5, 0, 5, 11, 8, 11)
        .tagBlock('minecraft:mineable/shovel')
    
    // Insulator
    event.create('tfcreborn:insulator/ceramic')
        .model('tfcreborn:block/insulator/ceramic')
        .stoneSoundType()
        .hardness(1.5)
        .resistance(6)
        .requiresTool(true)
        .fullBlock(false)
        .notSolid()
        .box(5, 0, 5, 11, 8, 11)
        .tagBlock('minecraft:mineable/pickaxe')

    // Glass Insulator
    event.create('tfcreborn:insulator/glass')
        .model('tfcreborn:block/insulator/glass')
        .glassSoundType()
        .hardness(1.5)
        .resistance(6)
        .requiresTool(true)
        .fullBlock(false)
        .notSolid()
        .renderType('translucent')
        .box(5, 0, 5, 11, 14, 11)
        .tagBlock('minecraft:mineable/pickaxe')
    
    // Precision Machine Frame
    event.create('tfcreborn:precision_machine_frame')
        .textureAll('tfcreborn:block/precision_machine_frame')
        .soundType(SoundType.METAL)
        .hardness(5)
        .resistance(12)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')

    // Refactory Clay Block
    event.create('tfcreborn:refactory_clay_block')
        .textureAll('tfcreborn:block/refactory_clay_block')
        .soundType(SoundType.GRAVEL)
        .hardness(0.6)
        .resistance(1.2)
        .requiresTool(false)
        .tagBlock('minecraft:mineable/shovel')

    // Refactory Bricks
    event.create('tfcreborn:refactory_bricks')
        .textureAll('tfcreborn:block/refactory_bricks')
        .soundType(SoundType.STONE)
        .hardness(5)
        .resistance(12)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')

    // Steel Reinforced Refactory Bricks
    event.create('tfcreborn:steel_reinforced_refactory_bricks')
        .textureAll('tfcreborn:block/steel_reinforced_refactory_bricks')
        .soundType(SoundType.STONE)
        .hardness(6)
        .resistance(20)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')

    // Wrought Iron Reinforced Fire Bricks
    event.create('tfcreborn:iron_reinforced_fire_bricks')
        .textureAll('tfcreborn:block/iron_reinforced_fire_bricks')
        .soundType(SoundType.DEEPSLATE_BRICKS)
        .hardness(5)
        .resistance(12)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')

    // Steel Reinforced Fire Bricks
    event.create('tfcreborn:steel_reinforced_fire_bricks')
        .textureAll('tfcreborn:block/steel_reinforced_fire_bricks')
        .soundType(SoundType.NETHER_BRICKS)
        .hardness(6)
        .resistance(20)
        .requiresTool(true)
        .tagBlock('minecraft:mineable/pickaxe')
})