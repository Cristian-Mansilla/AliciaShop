"use client";

import { Item } from "./type";

// FUNCION PARA RENDERIZAR LA LISTA DE ITEMS
export function ItemList<Type>({
  items,
  renderCallback,
}: Item<Type>) {
  if (items.length === 0) {
    return (
      <p className="text-center col-span-full mt-4">
        No hay productos con ese término de búsqueda
      </p>
    );
  }

  return (
    <>
      {items.map((item, i) => (
        <div key={`${i}`}>{renderCallback(item)}</div>
      ))}
    </>
  );
}
