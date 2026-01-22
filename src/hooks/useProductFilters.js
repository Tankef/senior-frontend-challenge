import { useCallback, useState } from "react";

export function useProductFilters(initial = { search: "", category: "all" }) {
  const [search, setSearch] = useState(initial.search);
  const [category, setCategory] = useState(initial.category);

  const setSearchFn = useCallback((value) => setSearch(value), []);
  const setCategoryFn = useCallback((value) => setCategory(value), []);

  return {
    search,
    setSearch: setSearchFn,
    category,
    setCategory: setCategoryFn,
  };
}