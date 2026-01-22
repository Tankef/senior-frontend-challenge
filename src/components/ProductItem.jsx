import styles from "./ProductItem.module.css";
export function ProductItem({ product }) {
  return (
    <li className={styles.item}>
      <h3>{product?.name}</h3>
      <p>{`$${product?.price}`}</p>
    </li>
  );
}
