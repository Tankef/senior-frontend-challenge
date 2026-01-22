import { useMemo } from "react";

export function useFilteredProducts(products, { search, category }) {
  const searchLower = useMemo(() => search?.trim().toLowerCase(), [search])

  return useMemo(() => {
    if (category === "all" && searchLower === "") return products;

    return products.filter(p => {
    if (category !== "all" && p.category !== category) return false;
    if (!p.name.toLowerCase().includes(searchLower)) return false;
    return true;
    });
  }, [products, category, searchLower])
}