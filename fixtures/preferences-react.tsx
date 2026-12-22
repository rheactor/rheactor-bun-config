// eslint-disable-next-line sort-imports
import { useState, useId } from "react";

export function Counter() {
  const id = useId();
  const [items, setItems] = useState<number[]>([]);

  function handleIncrement() {
    // eslint-disable-next-line bun/react-prefer-updater-function
    setItems([...items, 1]);
  }

  return (
    <button type="button" id={id} style={{ padding: 16 }} onClick={handleIncrement}>
      {/* eslint-disable-next-line bun/jsx-no-forbidden-nesting */}
      <button type="button">{items.length}</button>
    </button>
  );
}
