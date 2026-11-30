import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/services/ac-installation",
        destination: "/services",
        permanent: true,
      },
      // Retired commercial / large-system services — keep old URLs from 404ing.
      {
        source: "/services/cassette-ac-service",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/vrf-service",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/vrv-service",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/commercial-ac-service",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/services/commercial-amc-contracts",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
