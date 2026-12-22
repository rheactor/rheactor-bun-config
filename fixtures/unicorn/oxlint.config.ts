import { allRules } from "#oxlint.config.ts";

const config = {
  rules: allRules,
  plugins: ["unicorn"],
};

export default config;
