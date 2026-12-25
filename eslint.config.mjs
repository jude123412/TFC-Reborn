import js from "@eslint/js";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["kubejs/**/*.js"],

    extends: [js.configs.recommended],

    languageOptions: {
      sourceType: "script",

      globals: {
        global: "writable",
        TFCEvents: "readonly",
        TFC: "readonly",
        SoundType: "readonly",
        JEIEvents: "readonly",
        JEIKubeJSEvents: "readonly",
        LootJS: "readonly",
        LootEntry: "readonly",
        JsonIO: "readonly",

        ServerEvents: "readonly",
        StartupEvents: "readonly",
        ClientEvents: "readonly",
        ItemEvents: "readonly",
        BlockEvents: "readonly",
        EntityEvents: "readonly",
        PlayerEvents: "readonly",
        LevelEvents: "readonly",
        RecipeViewerEvents: "readonly",

        Java: "readonly",
        Item: "readonly",
        Ingredient: "readonly",
        Fluid: "readonly",
        Text: "readonly",
        Utils: "readonly",
        console: "readonly"
      }
    }
  }
]);
