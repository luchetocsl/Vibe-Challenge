// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import starlight from "@astrojs/starlight";

export default defineConfig({
	// Served from GitHub Pages under /Vibe-Challenge/
	site: "https://luchetocsl.github.io",
	base: "/Vibe-Challenge/",
	integrations: [
		starlight({
			title: "Vibe Coding Docs",
			favicon: "favicon.png",
			components: {
				SiteTitle: "./src/components/starlight/SiteTitle.astro",
				Sidebar: "./src/components/starlight/Sidebar.astro",
				PageTitle: "./src/components/starlight/PageTitle.astro",
				ThemeProvider: "./src/components/starlight/ThemeProvider.astro",
				ThemeSelect: "./src/components/starlight/ThemeSelect.astro",
			},
			head: [
				{
					tag: "link",
					attrs: {
						rel: "preconnect",
						href: "https://fonts.googleapis.com",
					},
				},
				{
					tag: "link",
					attrs: {
						rel: "preconnect",
						href: "https://fonts.gstatic.com",
						crossorigin: "",
					},
				},
				{
					tag: "link",
					attrs: {
						rel: "stylesheet",
						href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
					},
				},
			],
			customCss: ["./src/styles/starlight.css"],
			sidebar: [
				{
					label: "Docs",
					items: [
						{ label: "Introduction", slug: "docs" },
						{ label: "Getting Started", slug: "docs/getting-started" },
					],
				},
			],
		}),
	],
	vite: {
		plugins: [tailwindcss()],
		envPrefix: ["PUBLIC_"], // <- ¡Aquí dentro de vite!
	},
});
