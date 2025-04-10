// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
	vite: {
		preview: {
			allowedHosts: ["*"],
		},
		plugins: [tailwindcss()],
	},
	envPrefix: ["PUBLIC_"], // <- ¡Aquí fuera de vite!
});
