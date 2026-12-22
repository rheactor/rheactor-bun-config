import { defaultIgnorePatterns } from "./src/ignore-patterns.js";

const config = {
  ignorePatterns: [...defaultIgnorePatterns],
  jsdoc: {
    addDefaultToDescription: false,
    preferCodeFences: true,
    separateReturnsFromParam: true,
    separateTagGroups: true,
  },
  proseWrap: "always",
  sortImports: true,
  sortPackageJson: {
    sortScripts: true,
  },
  sortTailwindcss: {
    functions: ["twMerge", "twJoin"],
  },
};

export default config;
