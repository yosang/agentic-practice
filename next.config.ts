import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/lessons/01-modul-1-grunnlaget/05-fire-modenhetsnivaer",
        destination: "/lessons/01-modul-1-grunnlaget/07-veikartet-videre",
        permanent: true,
      },
      {
        source: "/lessons/02-modul-2-proof-agent/04-lab-uke-1-og-2-forste-skript",
        destination: "/lessons/02-modul-2-proof-agent/01-lab-3-forste-skript",
        permanent: true,
      },
      {
        source: "/lessons/02-modul-2-proof-agent/03-proof-agent-under-panseret",
        destination: "/lessons/02-modul-2-proof-agent/02-proof-agent-under-panseret",
        permanent: true,
      },
      {
        source: "/lessons/02-modul-2-proof-agent/05-lab-uke-3-og-4-proof-verify",
        destination: "/lessons/02-modul-2-proof-agent/03-lab-4-proof-verify",
        permanent: true,
      },
      {
        source: "/lessons/02-modul-2-proof-agent/06-fra-lab-til-automatikk",
        destination: "/lessons/02-modul-2-proof-agent/04-sett-opp-i-demo-app",
        permanent: true,
      },
      {
        source: "/lessons/03-modul-3-data-forge/02-lab-3-project-init-og-manifest",
        destination: "/lessons/03-modul-3-data-forge/02-lab-5-project-init-og-manifest",
        permanent: true,
      },
      {
        source: "/lessons/03-modul-3-data-forge/03-lab-4-faseinndelt-feature-slice",
        destination: "/lessons/03-modul-3-data-forge/03-lab-6-faseinndelt-feature-slice",
        permanent: true,
      },
      {
        source: "/lessons/03-modul-3-data-forge/05-veien-videre",
        destination: "/lessons/03-modul-3-data-forge/05-kodekvalitet-med-prettier",
        permanent: true,
      },
      {
        source: "/lessons/03-modul-3-data-forge/06-fra-lab-til-automatikk",
        destination: "/lessons/03-modul-3-data-forge/06-selvgaende-byggeflyt",
        permanent: true,
      },
      {
        source: "/lessons/04-modul-4-samspill/01-lab-5-tilstandsfil-og-samspill",
        destination: "/lessons/04-modul-4-orkestrering/01-lab-7-tilstandsfil",
        permanent: true,
      },
      {
        source: "/lessons/04-modul-4-samspill/02-lab-6-ci-og-flytte-til-egne-prosjekter",
        destination: "/lessons/04-modul-4-orkestrering/02-lab-8-github-actions",
        permanent: true,
      },
      {
        source: "/lessons/04-modul-4-samspill/03-lab-7-regler-og-hooks",
        destination: "/lessons/04-modul-4-orkestrering/03-lab-9-regler-og-hooks",
        permanent: true,
      },
      {
        source: "/lessons/05-modul-5-eierskap/02-lab-8-kodekart-og-overtakelse",
        destination: "/lessons/05-modul-5-eierskap/02-lab-10-kodekart-og-overtakelse",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
