'use client'

import { Product } from "./interface";
import { ItemList } from "@/utils/itemList";
import { productRenderer, products } from "./renderer";
import { usePagination } from "@/hooks/usePagination";
import { Pagination } from "@/utils/pagination";
import Search from "@/utils/search";
// CSS
import style from "./products.module.css";

// PARAMETROS DE PAGINACIÓN
type ProductListProp = {
  limit: number;
  page: number;
  searchParams?: string;
};

// COMPONENTE PRODUCTOS
export const Products: React.FC<ProductListProp> = ({ searchParams, limit, page }) => {
  
    const { paginatedItems, currentPage, totalPages } = usePagination<Product>({
      items: products,
      limit,
      page,
      search: searchParams,
      searchKey: (product) => product.name,
    });

  return (
    <section>
      <div>
        {/* buscador */}
        <Search placeholder="buscar..."/>
      </div>

      <div className={`${style.productsContainer} w-3/4 mx-auto justify-center `}>
      {/* listado de productos */}
        <ItemList<Product>
          items={paginatedItems}
          renderCallback={productRenderer}
        />
      </div>

      <div>
      {/* paginación */}
      <Pagination currentPage={currentPage} totalPages={totalPages} />
      </div>
    </section>
  );
};
