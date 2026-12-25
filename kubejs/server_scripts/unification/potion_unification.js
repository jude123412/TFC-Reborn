const PotionRegistry = Java.loadClass("com.tfcreborn.common.registry.PotionBrewingRegistry");
const ForgeRegistries = Java.loadClass("net.minecraftforge.registries.ForgeRegistries");

TFCEvents.data((event) => {
    PotionRegistry.getPotions().forEach((potion, entry) => {
        const potionId = entry.id();

        if (potionId.toString() === "minecraft:empty") return;

        const fluidId = `tfcreborn:potion/${potionId.getNamespace()}/${potionId.getPath()}`;

        event.drinkable(fluidId, (data) => {
            data.thirst(1);
            data.mayDrinkWhenFull(true);

            entry.effects().forEach((effect) => {
                const effectId = ForgeRegistries.MOB_EFFECTS.getKey(effect.effect());

                data.effect(effectId.toString(), (effectData) => {
                    effectData.duration(effect.duration());
                    effectData.amplifier(effect.amplifier());
                });
            });
        });
    });
});

ServerEvents.recipes((event) => {
    const recipeCounts = new Map();

    PotionRegistry.getBrewingRecipes().forEach((potion, recipes) => {
        recipes.forEach((recipe) => {
            const inputId = recipe.inputPotion();
            const outputId = recipe.outputPotion();

            const inputKey = ForgeRegistries.POTIONS.getKey(inputId);
            const outputKey = ForgeRegistries.POTIONS.getKey(outputId);

            const inputFluid = `tfcreborn:potion/${inputKey.getNamespace()}/${inputKey.getPath()}`;
            const outputFluid = `tfcreborn:potion/${outputKey.getNamespace()}/${outputKey.getPath()}`;

            const ingredient = JSON.parse(recipe.inputItem().toJson().toString());
            const path = outputKey.getPath();

            let recipeId;

            if (path.startsWith("extra_long_")) {
                recipeId = `extra_long_potion_of_${path.substring(11)}`;
            } else if (path.startsWith("long_")) {
                recipeId = `long_potion_of_${path.substring(5)}`;
            } else if (path.startsWith("strong_")) {
                recipeId = `strong_potion_of_${path.substring(7)}`;
            } else {
                recipeId = `potion_of_${path}`;
            }

            let count = recipeCounts.get(recipeId) ?? 0;
            // Uncomment to see recipe ids
            // in server logs
            // const id = `${recipeId}_${count++}`;
            // console.log(`[POTION RECIPE] ${id}`);
            event
                .custom({
                    type: "tfc:barrel_sealed",
                    input_item: {
                        ingredient: ingredient,
                        count: 1
                    },
                    input_fluid: {
                        ingredient: {
                            fluid: inputFluid
                        },
                        amount: 300
                    },
                    output_fluid: {
                        fluid: outputFluid,
                        amount: 300
                    },
                    duration: 24000
                })
                .id(`${recipeId}_${count++}`);
            recipeCounts.set(recipeId, count);

            // Bulk Fermenting Potions
            event.custom({
                type: "createdieselgenerators:bulk_fermenting",
                ingredients: [
                    {
                        fluid: inputFluid,
                        amount: 300
                    },
                    ingredient
                ],
                processingTime: 8000,
                results: [
                    {
                        fluid: outputFluid,
                        amount: 300
                    }
                ]
            });
        });
    });
});
