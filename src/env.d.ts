/// <reference types="astro/client" />

declare module "virtual:starlight/components/*" {
	const Component: any;
	export default Component;
}

declare module "virtual:starlight/user-config" {
	const config: any;
	export default config;
}

declare module "virtual:starlight/project-context" {
	const project: any;
	export default project;
}

declare module "virtual:starlight/pagefind-config" {
	export const pagefindUserConfig: any;
}
