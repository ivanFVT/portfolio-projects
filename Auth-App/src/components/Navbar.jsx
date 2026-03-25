import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-lg font-bold">Auth-App 🔐</h1>
      <div className="flex gap-4 items-center">
        <Link to="/">Inicio</Link>
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Registro</Link>
          </>
        ) : (
          <button onClick={logout} className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded">
            Cerrar sesión
          </button>
        )}
      </div>
    </nav>
  );
}
