export function ProductItem({ product }) {
  console.log("render", product.name);

  return (
    <div>
      <h3>{product.name}</h3>
      <p>{product.price}</p>
    </div>
  );
}
