// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
	vite: {
		preview: {
			allowedHosts: [".tresytres.mx"],
		},
		plugins: [tailwindcss()],
		// Ensure environment variables prefixed with PUBLIC_ are exposed to the client
		envPrefix: ["PUBLIC_"],
	},
});
