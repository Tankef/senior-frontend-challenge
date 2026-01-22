import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ProductList } from "./components/ProductList";
import { Filters } from "./components/Filters";
import { useProducts } from './hooks/useProducts';

export default function App() {
  const state = useProducts();

  if (state.isLoading) return <p>Cargando...</p>;
  if (state.error) return <p>Error al cargar productos</p>;

  return (
    <div>
      <h1>Tienda</h1>
      <Filters {...state} />
      <ProductList products={state.products} />
    </div>
  );
}