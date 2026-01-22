import { memo, useCallback } from "react";
import styles from "./Filters.module.css";
export const Filters = memo(function Filters({ search, onSearchChange, category, onCategoryChange }) {
  const handleSearchChange = useCallback((e) => {
    onSearchChange(e.target.value);
  }, [onSearchChange]);

  const handleCategoryChange = useCallback((e) => {
    onCategoryChange(e.target.value);
  }, [onCategoryChange]);

  return (
    <div>
      <input
        styles={styles.input}
        type="text"
        value={search}
        onChange={handleSearchChange}
        placeholder="Buscar..."
        aria-label="search"
      />

      <select value={category} onChange={handleCategoryChange} aria-label="category">
        <option value="all">Todos</option>
        <option value="books">Libros</option>
        <option value="tech">Tecnología</option>
      </select>
    </div>
  );
})
