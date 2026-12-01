function addBurnTime(event, item, burnTime) {
    event.modify(item, modifiedItem => {
        modifiedItem.burnTime = burnTime
    })
}

ItemEvents.modification(event => {
    addBurnTime(event, 'beneath:cursecoal', 1600)
    addBurnTime(event, 'tfc:powder/charcoal', 400)
    addBurnTime(event, 'tfcoreprocessing:kindle/charcoal_pellets', 1600)
    addBurnTime(event, 'tfcoreprocessing:kindle/charcoal_briquette', 6400)
    addBurnTime(event, 'tfcoreprocessing:kindle/coal_pellets', 1600)
    addBurnTime(event, 'tfcoreprocessing:kindle/coal_briquette', 6400)
    addBurnTime(event, 'kubejs:coal_coke_block', 32000)
    addBurnTime(event, 'kubejs:coal_coke', 3200)
    addBurnTime(event, 'avaritia:refined_coal_block', 8000)
    addBurnTime(event, 'kubejs:powder/coal', 400)
})