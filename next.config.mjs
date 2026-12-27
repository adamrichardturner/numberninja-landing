/** @type {import('next').NextConfig} */
const nextConfig = {
    // Self-hosted in Docker: emit a minimal standalone server.
    output: "standalone",
    poweredByHeader: false,
};

export default nextConfig;
