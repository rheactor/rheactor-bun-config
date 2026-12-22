import { existsSync } from "node:fs";

// Rule: node/no-path-concat
// eslint-disable-next-line node/no-path-concat
export const filepath = `${__dirname}/foo.js`;

// Rule: node/no-sync
// eslint-disable-next-line node/no-sync
existsSync("/");
