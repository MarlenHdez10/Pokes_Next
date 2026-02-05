import type { NextConfig } from "next";
import { hostname } from "os";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
    images : {
    remotePatterns:[
      {
      protocol:`https`,
      hostname: `raw.githubusercontent.com` ,
      port : ``,
      pathname: `**`,
      // pathname: `/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/**`,
      },
    ],
  },
};

export default nextConfig;
