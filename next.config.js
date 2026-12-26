/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
    poweredByHeader: false,
    async redirects() {
        return [
            // The template's sample article page, replaced by /blog/[slug].
            { source: '/blog-details', destination: '/blog', permanent: true },
            { source: '/blog-details/:path*', destination: '/blog', permanent: true },
            // English has no prefix, so each page has one address.
            { source: '/en', destination: '/', permanent: true },
            { source: '/en/:path*', destination: '/:path*', permanent: true },
        ];
    },
    // English pages keep their plain addresses, and app/[lang] renders them with `en`.
    // Skipped: Arabic, the API, Next.js and Vercel internals, and files (anything with a dot).
    async rewrites() {
        return {
            beforeFiles: [
                { source: '/', destination: '/en' },
                { source: '/:path((?!(?:ar|en|api|_next|_vercel)(?:/|$)|.*\\.).+)', destination: '/en/:path' },
            ],
        };
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "res.cloudinary.com",
            },
        ],
    },
}

module.exports = nextConfig
