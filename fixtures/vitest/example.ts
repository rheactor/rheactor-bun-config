import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  test,
  vi,
  // Rule: vitest/consistent-vitest-vi
  // eslint-disable-next-line vitest/consistent-vitest-vi
  vitest,
} from "vitest";

// Rule: vitest/no-mocks-import
// eslint-disable-next-line vitest/no-mocks-import
import { named as _named } from "#/fixtures/vitest/__mocks__/support";

// eslint-disable-next-line vitest/consistent-vitest-vi vitest/prefer-import-in-mock vitest/require-hook
vitest.mock("", { spy: true });

describe("example", () => {
  // empty
});

declare const numberValue: number;

// Rule: vitest/no-identical-title
// eslint-disable-next-line vitest/no-identical-title
describe("example", () => {
  interface Test {
    input: string;
    output: string;
  }

  const tests: Test[] = [{ input: "example", output: "example" }];

  // Rule: vitest/consistent-each-for
  // eslint-disable-next-line vitest/consistent-each-for
  it.for(tests)("example", () => {
    expect(true).toBe(true);
  });

  // Rule: vitest/consistent-test-it
  // eslint-disable-next-line vitest/consistent-test-it vitest/no-identical-title
  test("example", () => {
    expect(true).toBe(true);
  });

  // Rule: vitest/expect-expect
  // eslint-disable-next-line vitest/expect-expect vitest/no-identical-title vitest/prefer-todo
  it("example", () => {
    // empty
  });

  // Rule: vitest/hoisted-apis-on-top
  // eslint-disable-next-line vitest/hoisted-apis-on-top vitest/prefer-import-in-mock
  vi.mock("", { spy: true });

  // Rule: vitest/no-conditional-tests
  // eslint-disable-next-line vitest/no-conditional-tests
  if (Math.random()) {
    it("example", () => {
      // Rule: vitest/no-alias-methods
      // eslint-disable-next-line vitest/no-alias-methods
      expect(it).toBeCalledWith();

      // Rule: vitest/no-conditional-in-test
      // eslint-disable-next-line vitest/no-conditional-in-test
      if (Math.random()) {
        // Rule: vitest/no-conditional-expect
        // eslint-disable-next-line vitest/no-conditional-expect
        expect(true).toBe(true);
      }
    });
  }

  // Rule: vitest/no-disabled-tests
  // eslint-disable-next-line vitest/no-disabled-tests vitest/prefer-todo
  it.skip("foo", () => {
    // empty
  });

  // Rule: vitest/prefer-hooks-on-top
  // eslint-disable-next-line vitest/prefer-hooks-on-top
  beforeEach(() => {
    // empty
  });

  // Rule: vitest/no-duplicate-hooks
  // eslint-disable-next-line vitest/no-duplicate-hooks vitest/prefer-hooks-on-top
  beforeEach(() => {
    // empty
  });

  // Rule: vitest/no-focused-tests
  // eslint-disable-next-line vitest/no-focused-tests vitest/no-identical-title
  it.only("foo", () => {
    expect(true).toBe(true);

    const property = 123;

    // Rule: vitest/no-interpolation-in-snapshots
    // eslint-disable-next-line vitest/no-interpolation-in-snapshots
    expect({}).toMatchInlineSnapshot(`Object { property: ${property} }`);
  });

  // Rule: vitest/no-standalone-expect
  // eslint-disable-next-line vitest/no-standalone-expect vitest/require-hook
  expect(true).toBe(true);

  // eslint-disable-next-line vitest/no-identical-title
  it("example", () => {
    // Rule: vitest/no-test-return-statement
    // eslint-disable-next-line vitest/no-test-return-statement
    return expect(true).toBe(true);
  });

  // eslint-disable-next-line vitest/no-identical-title
  it("example", async () => {
    expect.assertions(1);

    // Rule: vitest/no-unneeded-async-expect-function
    // eslint-disable-next-line vitest/no-unneeded-async-expect-function
    await expect(async () => {
      await Promise.resolve();
    }).rejects.toThrow("");
  });
  // Rule: vitest/padding-around-after-all-blocks
  // eslint-disable-next-line vitest/padding-around-after-all-blocks vitest/prefer-hooks-on-top
  afterAll(() => {
    // empty
  });
  // Rule: vitest/padding-around-test-blocks
  // eslint-disable-next-line vitest/no-identical-title vitest/padding-around-test-blocks
  it("example", () => {
    expect(true).toBe(true);
  });

  // eslint-disable-next-line vitest/no-identical-title
  it("example", () => {
    // Rule: vitest/prefer-called-exactly-once-with
    // eslint-disable-next-line vitest/prefer-called-exactly-once-with
    expect(() => {
      // empty
    }).toHaveBeenCalledOnce();
    expect(() => {
      // empty
    }).toHaveBeenCalledWith("foo");
  });

  // eslint-disable-next-line vitest/no-identical-title
  it("example", () => {
    expect(() => {
      // empty
      // eslint-disable-next-line vitest/prefer-called-once vitest/no-alias-methods
    }).toBeCalledTimes(1);
    expect(() => {
      // empty
      // Rule: vitest/prefer-called-once
      // eslint-disable-next-line vitest/prefer-called-once
    }).toHaveBeenCalledTimes(1);
  });

  // eslint-disable-next-line vitest/no-identical-title
  it("example", () => {
    expect(() => {
      // empty
      // Rule: vitest/prefer-called-with
      // eslint-disable-next-line vitest/no-alias-methods vitest/prefer-called-with
    }).toBeCalled();
  });

  // eslint-disable-next-line vitest/no-identical-title
  it("example", () => {
    // Rule: vitest/prefer-comparison-matcher
    // eslint-disable-next-line vitest/prefer-comparison-matcher
    expect(numberValue > 5).toBe(true);
  });
});

// Rule: vitest/prefer-describe-function-title
// eslint-disable-next-line vitest/prefer-describe-function-title
describe("it", () => {
  // Rule: vitest/prefer-each
  // eslint-disable-next-line vitest/prefer-each
  for (const item of [] as number[]) {
    it(`Item: ${item}`, () => {
      expect(item).toBe("foo");
    });
  }

  it("example", () => {
    // Rule: vitest/prefer-equality-matcher
    // eslint-disable-next-line vitest/prefer-equality-matcher
    expect(numberValue === 5).toBe(true);
  });

  // eslint-disable-next-line vitest/no-identical-title vitest/prefer-expect-assertions
  it("example", async () => {
    // eslint-disable-next-line vitest/prefer-equality-matcher
    expect(numberValue === 5).toBe(true);

    await Promise.resolve();
  });

  // Rule: vitest/prefer-expect-assertions
  // eslint-disable-next-line vitest/prefer-expect-assertions
  it("passes", async () => {
    // Rule: vitest/prefer-expect-resolves
    // eslint-disable-next-line vitest/prefer-expect-resolves
    expect(await Promise.resolve()).toBe(true);
  });

  // eslint-disable-next-line vitest/prefer-hooks-on-top
  beforeEach(() => {
    // empty
  });

  // Rule: vitest/prefer-hooks-in-order
  // eslint-disable-next-line vitest/prefer-hooks-in-order vitest/prefer-hooks-on-top
  beforeAll(() => {
    // empty
  });

  it("type checking", () => {
    // Rule: vitest/prefer-expect-type-of
    // eslint-disable-next-line vitest/prefer-expect-type-of
    expect(typeof "hello").toBe("string");
  });
});

// Rule: vitest/prefer-import-in-mock
// eslint-disable-next-line vitest/prefer-import-in-mock
vi.mock("./path/to/module");

// eslint-disable-next-line vitest/no-identical-title
describe("example", () => {
  it.each([])("example", async () => {
    expect.hasAssertions();

    const { example } = await Promise.resolve({ example: 123 });

    // Rule: vitest/prefer-snapshot-hint
    // eslint-disable-next-line vitest/prefer-snapshot-hint
    expect(example).toMatchSnapshot();
    // eslint-disable-next-line vitest/prefer-snapshot-hint
    expect(example).toMatchSnapshot();
  });
});

// Rule: vitest/prefer-spy-on
// eslint-disable-next-line vitest/prefer-spy-on vitest/require-mock-type-parameters
Date.now = vi.fn();

// eslint-disable-next-line vitest/no-identical-title
describe("example", () => {
  it("example", () => {
    // Rule: vitest/prefer-strict-boolean-matchers
    // eslint-disable-next-line vitest/prefer-strict-boolean-matchers
    expect(true).toBeTruthy();

    // Rule: vitest/prefer-strict-equal
    // eslint-disable-next-line vitest/prefer-strict-equal
    expect({ abc: "a", def: undefined }).toEqual({ abc: "a" });

    // Rule: vitest/prefer-to-be
    // eslint-disable-next-line vitest/prefer-to-be
    expect(numberValue).not.toStrictEqual(5);

    // Rule: vitest/prefer-to-contain
    // eslint-disable-next-line vitest/prefer-to-contain
    expect([1].includes(1)).toBe(true);

    // Rule: vitest/prefer-to-have-length
    // eslint-disable-next-line vitest/prefer-to-have-length
    expect([].length).toBe(1);
  });

  // Rule: vitest/prefer-todo
  // eslint-disable-next-line vitest/no-identical-title vitest/expect-expect vitest/prefer-todo
  it("example", () => {
    // empty
  });

  // eslint-disable-next-line vitest/no-identical-title
  it("example", () => {
    // Rule: vitest/require-awaited-expect-poll
    // eslint-disable-next-line vitest/require-awaited-expect-poll
    expect.poll(() => document.querySelector(".element")).toBeDefined();
  });
});

const database = new Set([1, 2, 3]);

function clearDatabase() {
  database.clear();
}

// Rule: vitest/require-hook
// eslint-disable-next-line vitest/require-hook
clearDatabase();

// eslint-disable-next-line vitest/no-identical-title
describe("example", () => {
  it.concurrent("myLogic", () => {
    // Rule: vitest/require-local-test-context-for-concurrent-snapshots
    // eslint-disable-next-line vitest/require-local-test-context-for-concurrent-snapshots
    expect(true).toMatchSnapshot();
  });

  it("example", () => {
    // Rule: vitest/require-mock-type-parameters
    // eslint-disable-next-line vitest/require-mock-type-parameters
    const mocked = vi.fn();

    // Rule: vitest/require-to-throw-message
    // eslint-disable-next-line vitest/require-to-throw-message
    expect(mocked).toThrow();
  });
});

// Rule: vitest/require-top-level-describe
// eslint-disable-next-line vitest/require-top-level-describe vitest/warn-todo
test.todo("my test");

// Rule: vitest/valid-describe-callback
// eslint-disable-next-line vitest/valid-describe-callback
describe("myFunction()", (_done) => {
  // Rule: vitest/warn-todo
  // eslint-disable-next-line vitest/warn-todo
  it.todo("my test");

  it("example", () => {
    // Rule: vitest/valid-expect
    // eslint-disable-next-line vitest/valid-expect
    expect("something");

    // Rule: vitest/valid-expect-in-promise
    // eslint-disable-next-line vitest/valid-expect-in-promise
    Promise.resolve().then(() => {
      expect(1).toBe(1);
    });
  });

  // Rule: vitest/valid-title
  // eslint-disable-next-line vitest/valid-title
  it("", () => {
    expect(1).toBe(1);
  });

  // eslint-disable-next-line vitest/warn-todo
  it.todo("foo", () => {
    expect(1).toBe(1);
  });
});
