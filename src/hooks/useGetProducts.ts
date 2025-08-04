import { useState, useEffect } from "react";
import type { Product } from "../types/interfaces";

const useGetProducts = (limit: number, skip: number) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();
    const debounceTimeout = setTimeout(() => {
      const fetchProducts = async () => {
        setLoading(true);
        setError(null);

        try {
          const response = await fetch(
            `https://dummyjson.com/products?limit=${limit}&skip=${skip}&select=title,price,images,id`,
            { signal: controller.signal }
          );
          if (!response.ok) throw new Error("Network response was not ok");
          const data = await response.json();
          if (isMounted) setProducts(data.products);
        } catch (error: unknown) {
          if (error instanceof Error && error.name !== "AbortError") {
            console.error(error);
            if (isMounted) setError("Error fetching products");
          }
        } finally {
          if (isMounted) setLoading(false);
        }
      };

      fetchProducts();
    }, 300);

    return () => {
      isMounted = false;
      controller.abort();
      clearTimeout(debounceTimeout);
    };
  }, [limit, skip]);

  return { products, loading, error };
};

export default useGetProducts;
