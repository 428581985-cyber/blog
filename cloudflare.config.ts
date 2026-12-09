import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "heyumi-blog",
		compatibilityDate: "2026-12-08",
		observability: {
			enabled: true,
			traces: {
				enabled: true,
			},
		},
	},
});
