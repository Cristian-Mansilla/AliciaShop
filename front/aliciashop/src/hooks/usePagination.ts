import { useMemo } from "react";

type UsePaginationProps<Type> = {
  items: Type[];
  limit: number;
  page: number;
  search?: string;
  searchKey?: (item: Type) => string;
};

export function usePagination<Type>({
  items,
  limit,
  page,
  search,
  searchKey,
}: UsePaginationProps<Type>) {
  // Filtramos primero (si hay término de búsqueda y función searchKey)
  const filteredItems = useMemo(() => {
    if (!search || !searchKey) return items;
    return items.filter((item) =>
      searchKey(item).toLowerCase().includes(search.toLowerCase())
    );
  }, [items, search, searchKey]);

  // Calculamos el total de páginas sobre los items YA filtrados
  const totalPages = useMemo(
    () => Math.max(Math.ceil(filteredItems.length / limit), 1),
    [filteredItems.length, limit]
  );

  // Validamos que la página actual esté en rango
  const currentPage = Math.min(Math.max(page, 1), totalPages);

  // Recortamos los items según la página actual
  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * limit;
    return filteredItems.slice(startIndex, startIndex + limit);
  }, [filteredItems, currentPage, limit]);

  return { paginatedItems, currentPage, totalPages };
}