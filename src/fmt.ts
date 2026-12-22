import { defaultIgnorePatterns } from "#/ignore-patterns";

const config = {
  ignorePatterns: [...defaultIgnorePatterns],
  // objectWrap: "preserve",
  // printWidth: 100,
  // tabWidth: 2,
  // useTabs: false,
  // singleQuote: false,
  // jsxSingleQuote: false,
  // semi: true,
  // bracketSpacing: true,
  // singleAttributePerLine: false,
  // arrowParens: "always",
  // bracketSameLine: false,
  // quoteProps: "as-needed",
  // trailingComma: "all",
  jsdoc: {
    addDefaultToDescription: false,
    preferCodeFences: true,
    // separateReturnsFromParam: false,
    // separateTagGroups: false,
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

// eslint-disable-next-line import/no-default-export -- Configuration entry point.
export default config;
