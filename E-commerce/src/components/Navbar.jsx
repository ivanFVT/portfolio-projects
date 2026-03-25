import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-blue-600">
        Mi Tienda
      </Link>

      <div className="space-x-4">
        <Link to="/" className="text-gray-700 hover:text-blue-600">
          Inicio
        </Link>
        <Link to="/cart" className="text-gray-700 hover:text-blue-600">
          Carrito 🛒
        </Link>
      </div>
    </nav>
  );
}
