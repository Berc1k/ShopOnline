import { Navbar } from "./components/Navbar";
import { ProductsContainer } from "./components/ProductsContainer";

const App = () => {
  return (
    <>
      <Navbar />
      <ProductsContainer title="Featured Products" limit={7} skip={0} />
      <ProductsContainer title="New Arrivals" limit={7} skip={100} />
    </>
  );
};

export default App;
