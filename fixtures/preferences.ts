interface Item {
  id: number;
}

// eslint-disable-next-line typescript/no-generated-empty-object-type
export type EmptyItem = Omit<Item, "id">;

export function readItems(items: ReadonlyArray<Item>) {
  return items.map((item) => item.id);
}

export async function loadItems(load: () => Promise<Item[]>) {
  // eslint-disable-next-line typescript/return-await
  return load();
}
