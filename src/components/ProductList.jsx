import { Virtuoso } from "react-virtuoso";
import { ProductItem } from "./ProductItem";


export function ProductList({ products }) {
  const listProducts = Array.isArray(products) ? products : [];
  return (
    <Virtuoso
      data-testid="mock-virtuoso"
      style={{ height: '70vh' }} 
      totalCount={listProducts.length} 
      itemContent={(index) => <ProductItem product={listProducts[index]} />}
    />
  );
}