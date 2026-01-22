import { lazy, Suspense } from "react";
import "./App.css";

import { useProducts } from "./hooks/useProducts";
import { useProductFilters } from "./hooks/useProductFilters";
import { useDebounce } from "./hooks/useDebounce";
import { useFilteredProducts } from "./hooks/useFilteredProducts";

const ProductList = lazy(() =>
  import("./components/ProductList").then(module => ({ default: module.ProductList }))
);
const Filters = lazy(() => 
  import("./components/Filters").then(module => ({ default: module.Filters }))
);

export default function App() {
  const { products } = useProducts();
  const { search, setSearch, category, setCategory } = useProductFilters();

  const debouncedSearch = useDebounce(search, 200);
  const filteredProducts = useFilteredProducts(products, {
    search: debouncedSearch,
    category,
  });
  
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <h1>Tienda</h1>
        <Filters 
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory} 
        />
        <ProductList products={filteredProducts || []} />
      </Suspense>
    </div>
  );
}