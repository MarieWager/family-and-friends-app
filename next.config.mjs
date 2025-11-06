/** @type {import('next').NextConfig} */
 
const nextConfig = {
cacheComponents: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placecats.com", /*dette skal ændres ift API'et*/
        pathname: "/**",
      },
    ],
  },
}

export default nextConfig;
