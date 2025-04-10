// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
	vite: {
		preview: {
			allowedHosts: ["xs40gsso4koso0g4o80c0w4o.tresytres.mx"],
		},
		plugins: [tailwindcss()],
	},
	envPrefix: ["PUBLIC_"], // <- ¡Aquí fuera de vite!
});
