import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  // Buscar producto por ID (el id del URL es string, por eso usamos parseInt)
  const product = products.find((item) => item.id === parseInt(id));

  if (!product) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-semibold text-red-600">
          Producto no encontrado
        </h2>
        <Link to="/" className="text-blue-600 hover:underline mt-4 block">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Imagen */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover rounded-lg"
        />

        {/* Información del producto */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {product.name}
          </h2>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-2xl font-semibold text-blue-600 mb-6">
            ${product.price.toLocaleString()}
          </p>

          <button
            onClick={() => addToCart(product)}
            className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
          >
            Agregar al carrito
          </button>

          <Link
            to="/"
            className="block mt-4 text-gray-600 hover:text-blue-600 underline"
          >
            ← Volver al catálogo
          </Link>
        </div>
      </div>
    </div>
  );
}
