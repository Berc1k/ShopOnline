import { useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useSearchProducts } from "../hooks/useSearchProducts";
import { Dropdown } from "./Dropdown";

export function SearchBar() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const { products, loading, error } = useSearchProducts(searchQuery);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  return (
    <div className="relative">
      <div className="flex items-center bg-[var(--custom-light-brown)] rounded-lg px-3 py-3 max-w-md">
        <MagnifyingGlassIcon className="h-8 w-8 text-[var(--custom-dark-brown)] mr-2" />
        <input
          type="text"
          placeholder="Search for products"
          value={searchQuery}
          onChange={handleInputChange}
          className="bg-transparent outline-none flex-1 text-[var(--custom-dark-brown)] placeholder:text-[var(--custom-dark-brown)] text-lg"
        />
      </div>
      {searchQuery && (
        <Dropdown products={products} loading={loading} error={error} />
      )}
    </div>
  );
}
