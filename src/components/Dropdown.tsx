import { Link } from "react-router-dom";
import type { Product } from "../types/interfaces";

interface DropdownProps {
  products: Product[];
  loading: boolean;
  error: string | null;
}

export function Dropdown({ products, loading, error }: DropdownProps) {
  let content = null;

  if (loading) {
    content = <p className="p-2 text-center text-gray-500">Loading...</p>;
  } else if (error) {
    content = <p className="p-2 text-center text-red-500">{error}</p>;
  } else if (products.length === 0) {
    content = (
      <p className="p-2 text-center text-gray-500">No products found.</p>
    );
  } else {
    content = (
      <ul role="listbox">
        {products.map((product) => (
          <li
            key={product.id}
            className="p-4 text-[var(--custom-dark-brown)] text-lg cursor-pointer"
            role="option"
          >
            <Link to={`/product/${product.id}`}>{product.title}</Link>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="absolute bg-[var(--custom-light-brown)] shadow-lg max-h-60 overflow-y-auto w-full mt-2 rounded-lg z-10">
      {content}
    </div>
  );
}
