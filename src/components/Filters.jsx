export function Filters({ search, setSearch, category, setCategory }) {
  return (
    <div>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Buscar..."
      />

      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="all">Todos</option>
        <option value="books">Libros</option>
        <option value="tech">Tecnología</option>
      </select>
    </div>
  );
}
