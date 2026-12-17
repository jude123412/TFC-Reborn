StartupEvents.registry('item', event => {
    
    // Ceramics Registry

    // Unfired Refactory Brick
    event.create('tfcreborn:ceramic/unfired_refactory_brick')
        .texture('tfcreborn:item/ceramic/unfired_refactory_brick')
        .translationKey('tfcreborn:item/ceramic/unfired_refactory_brick')
        .tag('tfc:refactory_clay_recycle_1')

    // Refactory Brick
    event.create('tfcreborn:ceramic/refactory_brick')
        .texture('tfcreborn:item/ceramic/refactory_brick')
        .translationKey('tfcreborn:item/ceramic/refactory_brick')

    // Unfired Ceramic Plate
    event.create('tfcreborn:ceramic/unfired_ceramic_plate')
        .texture('tfcreborn:item/ceramic/unfired_ceramic_plate')
        .translationKey('tfcreborn:item/ceramic/unfired_ceramic_plate')

    // Ceramic Plate
    event.create('tfcreborn:ceramic/ceramic_plate')
        .texture('tfcreborn:item/ceramic_plate')
        .translationKey('tfcreborn:item/ceramic_plate')

    // Unfired Insulator
    event.create('tfcreborn:ceramic/unfired_ceramic_insulator')
        .texture('tfcreborn:item/ceramic/unfired_ceramic_insulator')
        .translationKey('tfcreborn:item/ceramic/unfired_ceramic_insulator')
    
    // Insulator
    event.create('tfcreborn:ceramic/ceramic_insulator')
        .texture('tfcreborn:item/ceramic/ceramic_insulator')
        .translationKey('tfcreborn:item/ceramic/ceramic_insulator')
})