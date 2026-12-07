import type { NextConfig } from "next";

const nextConfig = {
	output: 'standalone',
	reactStrictMode: true,

	compiler: {
		removeConsole: process.env.NODE_ENV === 'production',
	},

	experimental: {
		optimizePackageImports: ['react-icons', 'lucide-react'],
	},

	images: {
		remotePatterns: [
			{ protocol: 'https', hostname: 'hcm03.vstorage.vngcloud.vn' },
			{ protocol: 'https', hostname: 'img.youtube.com' },
		],
		formats: ['image/avif', 'image/webp'],
		deviceSizes: [640, 750, 828, 1080, 1200, 1920],
		imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
		minimumCacheTTL: 60 * 60 * 24 * 30,
		dangerouslyAllowSVG: true,
		contentDispositionType: 'attachment',
		contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
	},

	async rewrites() {
		const apiUrl =
			process.env.NEXT_PUBLIC_BASE_URL ||
			'https://api.hoidonganhemducmaria.com';
		return [
			{
				source: '/api/v1/:path*',
				destination: `${apiUrl}/api/v1/:path*`,
			},
		];
	},

	async headers() {
		return [
			{
				source: '/((?!api|_next/static|_next/image|favicon.ico).*)',
				headers: [
					{
						key: 'Cache-Control',
						// s-maxage: Cloudflare cache 60s
						// stale-while-revalidate: serve trang cũ trong khi Next.js revalidate
						value: 'public, s-maxage=60, stale-while-revalidate=59',
					},
				],
			},

			// Giữ nguyên: static images
			{
				source: '/:all*(svg|jpg|png|webp|avif)',
				headers: [
					{
						key: 'Cache-Control',
						value: 'public, max-age=31536000, immutable',
					},
				],
			},

			// Giữ nguyên: Next.js static assets
			{
				source: '/_next/static/:path*',
				headers: [
					{
						key: 'Cache-Control',
						value: 'public, max-age=31536000, immutable',
					},
				],
			},
		];
	},
};
export default nextConfig;

// Enable calling `getCloudflareContext()` in `next dev`.
// See https://opennext.js.org/cloudflare/bindings#local-access-to-bindings.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
