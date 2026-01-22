import { useEffect, useState } from "react";
import { API_PRODUCTS, ABORT_ERROR } from "../constants";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Cancela petición cuando en onMount se desmonta el componente 
    const controller = new AbortController();
    const fetchData = () => {
      setIsLoading(true);
      setError(null);
      fetch(API_PRODUCTS, { signal: controller.signal})
        .then(r => r.json())
        .then(data => setProducts(data))
        .catch((e) => {
          if (e.name !== ABORT_ERROR) setError(e.name);
        })
        .finally(() => {
          setIsLoading(false)
        })
    }
    fetchData();
    return () => controller.abort();
  }, []);

  return {
    products,
    isLoading,
    error,
  };
}