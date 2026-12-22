import { allRules } from "#oxlint.config.ts";

const config = {
  rules: allRules,
  plugins: ["promise"],
};

export default config;
