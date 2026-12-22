/* eslint-disable bun/no-side-effects-on-import -- Fixture statements run at module scope. */
export const promise = Promise.resolve()
  // Rule: promise/always-return
  // eslint-disable-next-line promise/always-return promise/prefer-await-to-then
  .then(() => {
    // eslint-disable-next-line no-console
    console.log(123);
  })
  // eslint-disable-next-line promise/always-return promise/prefer-await-to-then
  .then(() => {
    // eslint-disable-next-line no-console
    console.log(123);
  });

void Promise.resolve()
  // eslint-disable-next-line promise/always-return promise/prefer-await-to-then
  .then(() => {
    // eslint-disable-next-line no-console
    console.log(123);
  })
  // Rule: promise/prefer-await-to-then
  // eslint-disable-next-line promise/prefer-await-to-then
  .then(() => {
    // eslint-disable-next-line no-console
    console.log(123);
  });

export function avoidNew() {
  // Rule: promise/avoid-new
  // eslint-disable-next-line promise/avoid-new
  return new Promise(() => {
    // empty
  });
}

avoidNew()
  // eslint-disable-next-line promise/prefer-await-to-then
  .then(() => {
    // empty
  })
  // eslint-disable-next-line promise/prefer-await-to-then
  .catch(() => {
    // empty
  });

function callback(..._args: unknown[]) {
  // empty
}

Promise.resolve()
  // Rule: promise/no-callback-in-promise
  // eslint-disable-next-line promise/no-callback-in-promise promise/prefer-await-to-then
  .then(() => callback())
  // eslint-disable-next-line promise/no-callback-in-promise promise/prefer-await-to-then
  .catch(() => callback());

// eslint-disable-next-line promise/avoid-new
void new Promise((resolve, reject) => {
  if (Math.random()) {
    reject("error");

    return;
  }

  resolve("value");
});

// Rule: promise/no-nesting
// eslint-disable-next-line promise/no-nesting promise/prefer-await-to-then
void avoidNew().then(() => avoidNew().then(() => 123));

// @ts-expect-error: new Promise
// Rule: promise/no-new-statics
// eslint-disable-next-line promise/no-new-statics new-cap
export const noNewStatics = new Promise.resolve(value);

export function noPromiseInCallback(error: Error) {
  // eslint-disable-next-line no-console
  console.log(error);

  // Rule: promise/no-promise-in-callback
  // eslint-disable-next-line promise/no-promise-in-callback
  void Promise.all([]);
}

// eslint-disable-next-line promise/prefer-await-to-then
void avoidNew().finally(() => 123);

// Rule: promise/no-return-wrap
// eslint-disable-next-line promise/no-return-wrap promise/prefer-await-to-then
void avoidNew().then(() => Promise.resolve(4));

// Rule: promise/param-names
// eslint-disable-next-line promise/avoid-new promise/param-names
void new Promise((_rejected, _resolved) => {
  // empty
});

// Rule: promise/catch-or-return
// eslint-disable-next-line promise/catch-or-return promise/prefer-catch promise/prefer-await-to-then
avoidNew().then(
  () => 123,
  () => 456,
);

export function invalidPromiseParameters() {
  // @ts-expect-error: Promise.resolve accepts at most one argument.
  // Rule: promise/valid-params
  // eslint-disable-next-line promise/valid-params
  return Promise.resolve(1, 2);
}

export function preferCatch(pendingPromise: Promise<number>) {
  // Rule: promise/prefer-catch
  // eslint-disable-next-line promise/catch-or-return promise/prefer-await-to-then promise/prefer-catch
  pendingPromise.then(undefined, () => 0);
}

export function multipleResolved() {
  // eslint-disable-next-line promise/avoid-new
  return new Promise<number>((resolve) => {
    resolve(1);

    // Rule: promise/no-multiple-resolved
    // eslint-disable-next-line promise/no-multiple-resolved
    resolve(2);
  });
}

export function returnInFinally() {
  // eslint-disable-next-line eslint/arrow-body-style
  return Promise.resolve(1).finally(() => {
    // Rule: promise/no-return-in-finally
    // eslint-disable-next-line promise/no-return-in-finally
    return 2;
  });
}
