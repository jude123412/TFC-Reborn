ServerEvents.recipes((event) => {
    // Recipe Removal
    event.remove({ id: "immersivepetroleum:refinery/phenol" });
    event.custom({
        type: "immersiveengineering:refinery",
        catalyst: {
            tag: "forge:dusts/redstone"
        },
        energy: 240,
        input0: {
            amount: 5,
            tag: "forge:benzol"
        },
        input1: {
            amount: 5,
            tag: "forge:petroleum_gas"
        },
        result: {
            amount: 10,
            fluid: "railcraft:creosote"
        }
    });
});
