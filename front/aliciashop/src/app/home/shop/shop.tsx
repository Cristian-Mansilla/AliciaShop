'use server'

import Navbar from "@/components/navbar";
import { Products } from "@/components/products";

// desde el servidor ya cuento con las props searchParams
export const Shop = async (props: {
  searchParams: Promise<{
    search?: string;
    page?: string;
  }>;
}) => {
  const searchParams = await props.searchParams;
  const limit = 3; // limite por defecto de 10 unidades
  const page = searchParams?.page ? parseInt(searchParams.page) : 1; // una pagina por defecto
  const search = searchParams.search || "";

  return (
    <>
      <Navbar />

      <h1 className="mx-auto">🚧Tienda en construcción🚧</h1>

      <Products searchParams={search} limit={limit} page={page} />

      {/* footer */}
    </>
  );
};

export default Shop;
