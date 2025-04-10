// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
	vite: {
		plugins: [tailwindcss()],
	},
	envPrefix: ["PUBLIC_"], // <- ¡Aquí fuera de vite!
});
