ServerEvents.recipes(event => {

    // Framed Cube
    event.remove({id: 'framedblocks:framed_cube'})
    event.shaped(
        Item.of('framedblocks:framed_cube', 4), 
        [
            'LSL',
            'S S',
            'LSL'
        ],
        {
            L: '#tfc:lumber',
            S: '#forge:rods/wooden'
        }
    )

    // Eternal Framed Torch
    event.remove({id: 'framedblocks:framed_torch'})
    event.remove({id: 'framedblocks:framing_saw/framed_torch'})
    event.shaped(
        Item.of('framedblocks:framed_torch', 2),
        [
            'G',
            'S'
        ],
        {
            G: '#forge:dusts/glowstone',
            S: 'framedblocks:framed_cube'
        }
    )
    event.custom({
        type: 'framedblocks:frame',
        additives:[
            {
                ingredient: {
                    tag: 'forge:dusts/glowstone'
                },
                count: 1
            }
        ],
        material: 1536,
        result: {
            item: 'framedblocks:framed_torch',
            count: 2
        }
    })

    // Framed Soul Torch
    event.remove({id: 'framedblocks:framed_soul_torch'})
    event.remove({id: 'framedblocks:framing_saw/framed_soul_torch'})
    event.shaped(
        Item.of('framedblocks:framed_soul_torch', 2),
        [
            'G',
            'T',
            'S'
        ],
        {
            G: '#forge:dusts/glowstone',
            T: 'framedblocks:framed_cube',
            S: '#minecraft:soul_fire_base_blocks'
        }
    )
    event.custom({
        type: 'framedblocks:frame',
        additives:[
            {
                ingredient: {
                    tag: 'forge:dusts/glowstone'
                },
                count: 1
            },
            {
                ingredient: {
                    tag: 'minecraft:soul_fire_base_blocks'
                },
                count: 1
            }
        ],
        material: 1536,
        result: {
            item: 'framedblocks:framed_soul_torch',
            count: 2
        }
    })

    // Framed Redstone Torch
    event.remove({id: 'framedblocks:framed_redstone_torch'})
    event.remove({id: 'framedblocks:framing_saw/framed_redstone_torch'})
    event.shaped(
        Item.of('framedblocks:framed_redstone_torch'),
        [
            'G',
            'S'
        ],
        {
            G: '#forge:dusts/redstone',
            S: 'framedblocks:framed_cube'
        }
    )
    event.custom({
        type: 'framedblocks:frame',
        additives:[
            {
                ingredient: {
                    tag: 'forge:dusts/redstone'
                },
                count: 1
            }
        ],
        material: 1536,
        result: {
            item: 'framedblocks:framed_redstone_torch',
            count: 2
        }
    })
})