TFCEvents.worldgenData(event => {

    // Apatite Vein
    event.discVein(
        'kubejs_tfc:apatite_vein',

        [
            event.blockToWeightedBlockState(
                ['tfc:rock/raw/shale'],
                ['kubejs:ore/apatite/shale']
            ),
            event.blockToWeightedBlockState(
                ['tfc:rock/raw/claystone'],
                ['kubejs:ore/apatite/claystone']
            ),
            event.blockToWeightedBlockState(
                ['tfc:rock/raw/limestone'],
                ['kubejs:ore/apatite/limestone']
            ),
            event.blockToWeightedBlockState(
                ['tfc:rock/raw/conglomerate'],
                ['kubejs:ore/apatite/conglomerate']
            ),
            event.blockToWeightedBlockState(
                ['tfc:rock/raw/dolomite'],
                ['kubejs:ore/apatite/dolomite']
            ),
            event.blockToWeightedBlockState(
                ['tfc:rock/raw/chert'],
                ['kubejs:ore/apatite/chert']
            ),
            event.blockToWeightedBlockState(
                ['tfc:rock/raw/chalk'],
                ['kubejs:ore/apatite/chalk']
            )
        ],

        80,  // rarity
        0.45,  // density
        20,   // min_y
        140,  // max_y
        28,   // size
        4,    // height

        vein => {},
        placement => {}
    )
})

ServerEvents.tags('worldgen/placed_feature', event => {

    // TFC in Biome Veins
    event.add('tfc:in_biome/veins', 'kubejs_tfc:apatite_vein')
})