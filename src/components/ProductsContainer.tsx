import useGetProducts from "../hooks/useGetProducts";
import ProductCard from "./ProductCard";

interface ProductsContainerProps {
  title: string;
  limit: number;
  skip: number;
}

export function ProductsContainer({
  title,
  limit,
  skip,
}: ProductsContainerProps) {
  const { products, loading, error } = useGetProducts(limit, skip);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col items-center sm:items-stretch">
      <h1 className="text-3xl font-bold mb-6">{title}</h1>

      <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(225px,1fr))] ">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price || 0}
            image={
              Array.isArray(product.images) ? product.images[0] : undefined
            }
            id={product.id}
          />
        ))}
      </div>
    </div>
  );
}
