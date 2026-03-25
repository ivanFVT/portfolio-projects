import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-2">{product.description}</p>
        <p className="font-bold text-blue-600 mb-3">${product.price.toLocaleString()}</p>

        <div className="flex justify-between items-center gap-2">
          <Link
            to={`/product/${product.id}`}
            className="flex-1 bg-gray-200 text-center py-2 rounded hover:bg-gray-300 transition"
          >
            Ver
          </Link>

          <button
            onClick={() => addToCart(product)}
            className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
}
