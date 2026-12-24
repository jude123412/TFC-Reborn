import js from "@eslint/js";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["kubejs/**/*.js"],

    extends: [js.configs.recommended],

    languageOptions: {
      sourceType: "script",

      globals: {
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
