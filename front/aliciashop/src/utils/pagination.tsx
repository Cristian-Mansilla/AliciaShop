import Link from "next/link";
import { PaginationProps } from "./type";

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-4 mt-4">
      {/* Botón Anterior */}
      {currentPage > 1 && (
        <Link href={`?page=${currentPage - 1}`}>← Anterior</Link>
      )}

      <div className="flex gap-2">
        {pages.map((page) => (
          <Link
            key={page}
            href={`?page=${page}`}
            className={page === currentPage ? "font-bold underline" : ""}
          >
            {page}
          </Link>
        ))}
      </div>

      {/* Botón Siguiente */}
      {currentPage < totalPages && (
        <Link href={`?page=${currentPage + 1}`}>Siguiente →</Link>
      )}
    </div>
  );
}
