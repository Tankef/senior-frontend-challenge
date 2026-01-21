import { ProductItem } from "./ProductItem";

export function ProductList({ products }) {
  return (
    <div>
      {products.map(p => (
        <ProductItem key={p.id} product={p} />
      ))}
    </div>
  );
}
