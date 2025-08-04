import { Logo } from "./Logo";
import { SearchBar } from "./Searchbar";

export function Navbar() {
  return (
    <nav className="border-b border-gray-200 px-10 py-7">
      <div className=" flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:items-center">
        <Logo />
        <SearchBar />
      </div>
    </nav>
  );
}
