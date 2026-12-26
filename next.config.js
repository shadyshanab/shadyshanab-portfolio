/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
    poweredByHeader: false,
    // The template's sample article page, replaced by /blog/[slug].
    async redirects() {
        return [
            { source: '/blog-details', destination: '/blog', permanent: true },
            { source: '/blog-details/:path*', destination: '/blog', permanent: true },
        ];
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
