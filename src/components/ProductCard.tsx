import { Link } from "react-router-dom";

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  image?: string;
}

function ProductCard({ id, title, price, image }: ProductCardProps) {
  return (
    <Link to={`/products/${id}`}>
      <div className="w-64  p-5 rounded-lg flex flex-col items-start hover:shadow-lg hover:scale-110 transition-all duration-300">
        <img
          src={image}
          alt={`Product: ${title}`}
          className="object-cover rounded-lg mb-4"
        />
        <h2 className="text-xl">{title}</h2>
        <p className="text-lg text-[var(--custom-dark-brown)]">${price}</p>
      </div>
    </Link>
  );
}

export default ProductCard;
