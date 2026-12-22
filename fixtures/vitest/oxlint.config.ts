import { vitestRules } from "#oxlint.config.ts";

const config = {
  rules: vitestRules,
  plugins: ["vitest"],
};

export default config;
