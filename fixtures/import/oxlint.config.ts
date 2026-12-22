import { allRules } from "#oxlint.config.ts";

const config = {
  rules: allRules,
  plugins: ["import"],
};

// eslint-disable-next-line import/no-default-export -- Configuration entry point.
export default config;
