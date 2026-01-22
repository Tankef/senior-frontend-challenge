import { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

export function useProducts() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("all");

  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    if (!res.ok) throw new Error("Error al cargar productos");
    return res.json();
  };

  const { data: products = [], isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const filtered = useMemo(() => products.filter(p => {
    if (category !== "all" && p.category !== category) return false;
    if (!p.name.toLowerCase().includes(debouncedSearch.toLowerCase())) return false;
    return true;
  }), [products, category, debouncedSearch]);

  return {
    products: filtered,
    search,
    setSearch,
    category,
    setCategory,
    isLoading, 
    error,
  };
}
