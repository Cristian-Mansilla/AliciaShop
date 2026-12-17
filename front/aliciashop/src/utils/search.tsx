"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";

export default function Search({ placeholder }: { placeholder: string }) {
  const searchParams = useSearchParams();
  const pathname = usePathname(); // obtengo el pathname
  const { replace } = useRouter();
   
  const handleSearch = (term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) params.set("search", term);
    else params.delete("search");

    replace(`${pathname}?${params.toString()}`) // agrego al pathname el termino a buscar
  };

  return (
    <>
      <div className="mx-auto flex gap-2 justify-center">
        <label htmlFor="">🔎</label>
        <input
          onChange={(event) => handleSearch(event.target.value)}
          type="text"
          placeholder={placeholder}
          defaultValue={searchParams.get('search')?.toString()} // sincronizacion entre el pathname y el imput
        />
      </div>
    </>
  );
}
