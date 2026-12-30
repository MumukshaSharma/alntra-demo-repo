export default {
  devIndicators: false,
  experimental: { cpus: 3 },
  async redirects() {
    return [
      "cyber-security",
      "cloud",
      "automation-service",
      "data-analytics",
      "software-development",
      "system-integrator",
      "about-us",
      "get-in-touch-2",
      "privacy-policy",
    ].map((slug, i) => ({
      source: "/index.php/" + slug,
      destination: [
        "/services/cybersecurity",
        "/services/cloud-transformation",
        "/services/automation",
        "/services/data-analytics",
        "/services/software-development",
        "/services/system-integration",
        "/about",
        "/contact",
        "/privacy-policy",
      ][i],
      permanent: true,
    }));
  },
};
