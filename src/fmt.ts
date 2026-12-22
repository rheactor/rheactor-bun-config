import { defaultIgnorePatterns } from "#ignore-patterns";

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
