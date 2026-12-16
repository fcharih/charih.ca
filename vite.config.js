import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit()],
	ssr: {
		// These packages ship ES module syntax in a plain .js file without
		// "type": "module", so Node can't load them at runtime in the server
		// function. Bundling them with Vite avoids the resulting crash.
		noExternal: ['@contentful/rich-text-html-renderer', '@contentful/rich-text-types']
	}
});
