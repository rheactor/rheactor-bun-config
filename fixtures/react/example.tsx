import {
  Component,
  Children,
  cloneElement,
  createContext,
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { PropsWithChildren } from "react";

interface Properties {
  items?: number[];
  string: string;
  isBoolean: boolean;
  onEvent?(this: void): void;
}

// Rule: react/function-component-definition
// eslint-disable-next-line react/function-component-definition react/jsx-no-useless-fragment
export const Component_B = () => <></>;

// eslint-disable-next-line react/no-multi-comp
export function ComponentC({ isBoolean, children }: PropsWithChildren & Partial<Properties>) {
  return (
    <div>
      {isBoolean}

      {/* Rule: react/no-react-children */}
      {/* eslint-disable-next-line react/no-react-children */}
      <div>{Children.toArray(children)}</div>
    </div>
  );
}

// Rule: react/no-object-type-as-default-prop
// eslint-disable-next-line react/no-multi-comp react/no-object-type-as-default-prop
export function ReactPurity({ items = [1, 2, 3], string, isBoolean, onEvent }: Properties) {
  const [state, setState] = useState(0);

  useEffect(
    () => {
      console.log(string, isBoolean);

      setState(123);

      console.log(state);
    },
    // Rule: react/exhaustive-deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const eventHandler = useCallback(() => {
    onEvent?.();
  }, [onEvent]);

  const props = { isBoolean };

  // Rule: react/no-unstable-nested-components
  // eslint-disable-next-line react/no-unstable-nested-components
  function UnstableNestedComponent() {
    return <div />;
  }

  if (Math.random()) {
    // Rule: react/rules-of-hooks
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [invalidState, setInvalidState] = useState(false);

    setInvalidState(true);

    console.log(invalidState);
  }

  return (
    <>
      {/* Rule: react/button-has-type */}
      {/* eslint-disable-next-line react/button-has-type */}
      <button>Example</button>

      {/* Rule: react/checked-requires-onchange-or-readonly */}
      {/* eslint-disable-next-line react/checked-requires-onchange-or-readonly */}
      <input type="checkbox" checked />

      {/* Rule: react/iframe-missing-sandbox */}
      {/* eslint-disable-next-line react/iframe-missing-sandbox */}
      <iframe />

      <ReactPurity
        // Rule: react/jsx-curly-brace-presence
        // eslint-disable-next-line react/jsx-curly-brace-presence
        string={"123"}
        // Rule: react/jsx-boolean-value
        // eslint-disable-next-line react/jsx-boolean-value
        isBoolean={true}
        // Rule: react/jsx-handler-names
        // eslint-disable-next-line react/jsx-handler-names
        onEvent={eventHandler}
      />

      {/* Rule: react/jsx-fragments */}
      {/* eslint-disable-next-line react/jsx-fragments react/jsx-no-useless-fragment */}
      <Fragment>Example</Fragment>

      {/* Rule: react/jsx-key */}
      {/* eslint-disable-next-line react/jsx-key */}
      {[1, 2, 3].map(() => (
        // Rule: react/jsx-pascal-case
        // eslint-disable-next-line react/jsx-pascal-case
        <Component_B />
      ))}

      {/* Rule: react/jsx-no-comment-textnodes */}
      {/* eslint-disable-next-line react/jsx-no-comment-textnodes react/jsx-no-useless-fragment */}
      <>// Example</>

      {/* Rule: react/jsx-no-target-blank */}
      {/* eslint-disable-next-line react/jsx-no-target-blank */}
      <a href="https://google.com" target="_blank">
        Test
      </a>

      {/* Rule: react/jsx-props-no-spread-multi */}
      {/* eslint-disable-next-line react/jsx-props-no-spread-multi react/no-children-prop react/self-closing-comp */}
      <ComponentC {...props} children="Test" {...props}></ComponentC>

      {[1, 2, 3].map((item, key) => (
        // Rule: react/no-array-index-key
        // eslint-disable-next-line react/no-array-index-key
        <div key={key}>{item}</div>
      ))}

      {items.map((item) =>
        // Rule: react/no-clone-element
        // eslint-disable-next-line react/no-clone-element
        cloneElement(<div>{item}</div>, { item }),
      )}

      {/* Rule: react/no-danger-with-children */}
      {/* eslint-disable-next-line react/no-danger-with-children */}
      <div
        // Rule: react/no-danger
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: "Hello World" }}
      >
        Teste
      </div>

      {/* Rule: react/no-unescaped-entities */}
      {/* eslint-disable-next-line react/no-unescaped-entities */}
      <div>'</div>

      <UnstableNestedComponent />

      {/* Rule: react/self-closing-comp */}
      {/* eslint-disable-next-line react/self-closing-comp */}
      <br></br>
    </>
  );
}

const Context = createContext({});

// eslint-disable-next-line react/no-multi-comp
export function ContextProvider() {
  const [state, setState] = useState(0);

  useEffect(() => {
    // Rule: react/set-state-in-effect
    // eslint-disable-next-line react/set-state-in-effect
    setState(123);
  }, []);

  // Rule: react/jsx-no-constructed-context-values
  // eslint-disable-next-line react/jsx-no-constructed-context-values
  return <Context.Provider value={{ state }}>Example</Context.Provider>;
}

// Rule: react/only-export-components
// eslint-disable-next-line react/only-export-components
export const onlyExportsComponents = 123;

// eslint-disable-next-line react/no-multi-comp
export function ErrorBoundaries() {
  try {
    // Rule: react/error-boundaries
    // eslint-disable-next-line react/error-boundaries
    return <div />;
  } catch {
    return null;
  }
}

// eslint-disable-next-line no-unused-vars
let globalVariable = 123;

// eslint-disable-next-line react/no-multi-comp
export function ReactGlobals() {
  // Rule: react/globals
  // eslint-disable-next-line react/globals
  globalVariable = 456;

  return <div />;
}

// eslint-disable-next-line react/no-multi-comp
export function ReactImmutability() {
  // Rule: react/hook-use-state
  // eslint-disable-next-line react/hook-use-state
  const [state] = useState({ a: 0 });

  // Rule: react/immutability
  // eslint-disable-next-line react/immutability
  state.a = 1; // mutates state directly

  return <div>{state.a}</div>;
}

function useHook() {
  throw new Error("Function not implemented.");
}

// eslint-disable-next-line react/only-export-components
export function usePreserveManualMemoization(x: number) {
  const value: number[] = [];

  useHook();

  value.push(x);

  // Rule: react/preserve-manual-memoization
  // eslint-disable-next-line react/preserve-manual-memoization react-hooks/exhaustive-deps
  return useCallback(() => [value], [value]);
}

// eslint-disable-next-line react/no-multi-comp
export function ReactPurityB() {
  // Rule: react/purity
  // eslint-disable-next-line react/purity
  const rand = Math.random();

  return <div>{rand}</div>;
}

// eslint-disable-next-line react/no-multi-comp
export function ReactRefs() {
  const ref = useRef(null);

  // Rule: react/refs
  // eslint-disable-next-line react/refs
  const value = ref.current;

  return <div>{value}</div>;
}

export function ReactSetStateInEffect() {
  const [state, setState] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react/set-state-in-effect
    setState((s) => s + 1);
  }, []);

  return state;
}

// eslint-disable-next-line react/no-multi-comp
export function ReactSetStateInRender() {
  const [state, setState] = useState(0);

  // Rule: react/set-state-in-render
  // eslint-disable-next-line react/set-state-in-render
  setState(state + 1);

  return <div>{state}</div>;
}

// eslint-disable-next-line react/no-multi-comp
export function ReactStaticComponents() {
  const Component = () => ReactSetStateInRender();

  // Rule: react/static-components
  // eslint-disable-next-line react/static-components
  return <Component />;
}

// eslint-disable-next-line react/no-multi-comp
export function ReactUseMemo() {
  // Rule: react/use-memo
  // eslint-disable-next-line react/use-memo
  const x = useMemo(async () => {
    await Promise.resolve();

    return 123;
  }, []);

  return <div>{x}</div>;
}

// eslint-disable-next-line react/no-multi-comp
export function ReactUnsupportedSyntax() {
  // eslint-disable-next-line no-eval
  eval("props.x = true");

  return <div />;
}

// eslint-disable-next-line react/no-multi-comp
export function ReactVoidUseMemo() {
  // Rule: react/void-use-memo
  // eslint-disable-next-line react/void-use-memo
  useMemo(() => {
    console.log(123);
  }, []);

  return <div />;
}

// eslint-disable-next-line react/no-multi-comp
export function ReactNoDerivingStateInEffects() {
  // eslint-disable-next-line react/hook-use-state
  const [firstName] = useState("X");
  // eslint-disable-next-line react/hook-use-state
  const [lastName] = useState("Y");
  const [fullName, setFullName] = useState("");

  useEffect(() => {
    // Rule: react/no-deriving-state-in-effects
    // eslint-disable-next-line react/set-state-in-effect react/no-deriving-state-in-effects
    setFullName(`${firstName} ${lastName}`);
  }, [firstName, lastName]);

  return <div>{fullName}</div>;
}

// eslint-disable-next-line react/no-multi-comp
export function ReactCapitalizedCalls() {
  // Rule: react/capitalized-calls
  // eslint-disable-next-line react/capitalized-calls
  return <div>{ReactNoDerivingStateInEffects()}</div>;
}

// eslint-disable-next-line react/no-multi-comp
export function ReactHooks(x: number) {
  if (x > 0) {
    // eslint-disable-next-line react/hook-use-state react-hooks/rules-of-hooks
    useState(0); // hooks may not be called conditionally
  }

  return <div>{x}</div>;
}

export function ReactMemoDependencies({ x, y }: { x: number; y: number }) {
  // Rule: react/memo-dependencies
  // eslint-disable-next-line react/memo-dependencies react-hooks/exhaustive-deps
  return useMemo(() => x, [x, y]);
}

// eslint-disable-next-line react/no-multi-comp
export function EffectDependencies({ value }: { value: string }) {
  useEffect(
    () => {
      document.title = value;
    },
    // Suppressing the classic rule also prevents this compiler diagnostic.
    // Rule: react/exhaustive-effect-dependencies
    // eslint-disable-next-line react/exhaustive-deps
    [],
  );

  return <div />;
}

// eslint-disable-next-line react/no-multi-comp
export function ConditionalHooks({ enabled }: { enabled: boolean }) {
  if (enabled) {
    // Suppressing the classic rule also prevents this compiler diagnostic.
    // Rule: react/hooks
    // eslint-disable-next-line react/rules-of-hooks
    useRef(null);
  }

  return <div />;
}

// eslint-disable-next-line react/no-multi-comp
export class FirstComponent extends Component {
  public override render() {
    return <div />;
  }
}

// Rule: react/no-multi-comp
// eslint-disable-next-line react/no-multi-comp
export class SecondComponent extends Component {
  public override render() {
    return <div />;
  }
}

// eslint-disable-next-line react/no-multi-comp
export function StringRef() {
  // @ts-expect-error: String refs were removed from React's ref type.
  // Rule: react/no-string-refs
  // eslint-disable-next-line react/no-string-refs
  return <div ref="legacy" />;
}

// eslint-disable-next-line react/no-multi-comp
export function InvalidConstAssignment() {
  // eslint-disable-next-line eslint/no-const-assign
  const value = 0;

  // @ts-expect-error: This fixture demonstrates invalid const reassignment.
  // Rule: react/syntax
  // eslint-disable-next-line react/syntax
  value = 1;

  return <div>{value}</div>;
}

// eslint-disable-next-line react/no-multi-comp
export function UnsupportedEffectFinally() {
  useEffect(() => {
    // Rule: react/todo
    // eslint-disable-next-line react/todo
    try {
      document.title = "example";
    } finally {
      document.title = "cleanup";
    }
  }, []);

  return <div />;
}

// eslint-disable-next-line react/no-multi-comp
export function VoidElementChildren() {
  // Rule: react/void-dom-elements-no-children
  // eslint-disable-next-line react/void-dom-elements-no-children
  return <br>Example</br>;
}

// eslint-disable-next-line react/no-multi-comp
export function UselessFragment() {
  return (
    // Rule: react/jsx-no-useless-fragment
    // eslint-disable-next-line react/jsx-no-useless-fragment
    <>
      <div />
    </>
  );
}

// eslint-disable-next-line react/no-multi-comp
export function ChildrenProp() {
  // Rule: react/no-children-prop
  // eslint-disable-next-line react/no-children-prop
  return <div children="example" />;
}
