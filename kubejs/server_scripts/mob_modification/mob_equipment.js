EntityEvents.spawned("twilightforest:minotaur", (event) => {
    const entity = event.entity;

    if (entity.persistentData.getBoolean("equipmentChecked")) return;

    entity.persistentData.putBoolean("equipmentChecked", true);

    if (Math.random() < 0.75) {
        const weapons = Ingredient.of("#tfc:mob_mainhand_weapons").itemIds;

        if (weapons.length > 0) {
            const weapon = weapons[Math.floor(Math.random() * weapons.length)];

            entity.setItemSlot("mainhand", Item.of(weapon));
        }
    }
});
