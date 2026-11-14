import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { investigacionSchema, materialSchema, servicioSchema } from "./lib/schemas";

export const collections = {
  servicios: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/servicios" }),
    schema: servicioSchema,
  }),
  investigacion: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/investigacion" }),
    schema: investigacionSchema,
  }),
  material: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/material" }),
    schema: materialSchema,
  }),
};
