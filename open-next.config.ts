// open-next.config.ts for @opennextjs/cloudflare
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The site is fully prerendered (project pages use generateStaticParams with
// dynamicParams = false). Without an incremental cache the Worker can't find
// those prerendered pages and answers 404, so serve them from static assets.
export default defineCloudflareConfig({
	incrementalCache: staticAssetsIncrementalCache,
});
