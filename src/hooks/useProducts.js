import { useEffect, useState } from "react";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetch("/api/products")
      .then(r => r.json())
      .then(data => setProducts(data));
  }, []);

  const filtered = products.filter(p => {
    if (category !== "all" && p.category !== category) return false;
    if (!p.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return {
    products: filtered,
    search,
    setSearch,
    category,
    setCategory
  };
}
