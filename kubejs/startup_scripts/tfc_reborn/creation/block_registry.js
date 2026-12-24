StartupEvents.registry("block", (event) => {
    // Block of Coal Coke
    event
        .create("tfcreborn:coal_coke_block")
        .textureAll("tfcreborn:block/coal_coke")
        .stoneSoundType()
        .hardness(5)
        .resistance(6)
        .requiresTool(true)
        .tagBlock("minecraft:mineable/pickaxe")
        .tagItem("tfc:forge_fuel")
        .tagItem("rosia:fire_box_fuel")
        .tagItem("forge:storage_blocks")
        .tagItem("forge:storage_blocks/coal_coke");

    // Precision Machine Frame
    event
        .create("tfcreborn:precision_machine_frame")
        .textureAll("tfcreborn:block/precision_machine_frame")
        .soundType(SoundType.METAL)
        .hardness(5)
        .resistance(12)
        .requiresTool(true)
        .tagBlock("minecraft:mineable/pickaxe");

    // Refractory Clay Block
    event
        .create("tfcreborn:refractory_clay_block")
        .textureAll("tfcreborn:block/refractory_clay_block")
        .soundType(SoundType.GRAVEL)
        .hardness(0.6)
        .resistance(1.2)
        .requiresTool(false)
        .tagBlock("minecraft:mineable/shovel");

    // Refractory Bricks
    event
        .create("tfcreborn:refractory_bricks")
        .textureAll("tfcreborn:block/refractory_bricks")
        .soundType(SoundType.STONE)
        .hardness(5)
        .resistance(12)
        .requiresTool(true)
        .tagBlock("minecraft:mineable/pickaxe");

    // Steel Reinforced Refractory Bricks
    event
        .create("tfcreborn:steel_reinforced_refractory_bricks")
        .textureAll("tfcreborn:block/steel_reinforced_refractory_bricks")
        .soundType(SoundType.STONE)
        .hardness(6)
        .resistance(20)
        .requiresTool(true)
        .tagBlock("minecraft:mineable/pickaxe");

    // Wrought Iron Reinforced Fire Bricks
    event
        .create("tfcreborn:iron_reinforced_fire_bricks")
        .textureAll("tfcreborn:block/iron_reinforced_fire_bricks")
        .soundType(SoundType.DEEPSLATE_BRICKS)
        .hardness(5)
        .resistance(12)
        .requiresTool(true)
        .tagBlock("minecraft:mineable/pickaxe");

    // Steel Reinforced Fire Bricks
    event
        .create("tfcreborn:steel_reinforced_fire_bricks")
        .textureAll("tfcreborn:block/steel_reinforced_fire_bricks")
        .soundType(SoundType.NETHER_BRICKS)
        .hardness(6)
        .resistance(20)
        .requiresTool(true)
        .tagBlock("minecraft:mineable/pickaxe");
});
