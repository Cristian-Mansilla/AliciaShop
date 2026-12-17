// INTERFACE GENERICA DE ITEMS
export interface Item<Type> {
    items: Type[];
    renderCallback: (item: Type) => React.ReactNode; 
}

export type PaginationProps = {
    currentPage: number,
    totalPages: number,
}