ServerEvents.recipes((event) => {
    // Kapok Latex
    event.custom({
        type: "afc:tree_tapping",
        input_block: "tfc:wood/log/kapok",
        result_fluid: {
            fluid: "afc:latex",
            amount: 1
        },
        minimum_temperature: 18
    });

    // Gum Arabic Latex
    event.custom({
        type: "afc:tree_tapping",
        input_block: "afc:wood/log/gum_arabic",
        result_fluid: {
            fluid: "afc:latex",
            amount: 1
        },
        minimum_temperature: 15
    });
});
