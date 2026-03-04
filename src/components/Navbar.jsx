import { Link, useNavigate } from "react-router-dom";
import { LogOut, ShoppingCart, Utensils, LayoutDashboard } from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 px-8 py-4 flex justify-between items-center transition-all duration-300">
      <Link to="/" className="text-3xl font-extrabold text-orange-600 flex items-center gap-2 hover:scale-105 transition-transform">
        <Utensils size={32} />
        <span>Foodie</span>
      </Link>

      <div className="flex items-center space-x-6 font-medium text-gray-700">
        {!token ? (
          <>
            <Link to="/login" className="hover:text-orange-600 transition-colors">
              Login
            </Link>
            <Link
              to="/register"
              className="px-5 py-2.5 rounded-full bg-orange-600 text-white hover:bg-orange-700 shadow-md hover:shadow-lg transition-all"
            >
              Sign Up
            </Link>
          </>
        ) : (
          <>
            {role === "admin" ? (
              <>
                <Link to="/admin-dashboard" className="hover:text-orange-600 transition-colors flex items-center gap-1">
                  <LayoutDashboard size={20} /> Dashboard
                </Link>
                <Link to="/admin-restaurants" className="hover:text-orange-600 transition-colors">Restaurants</Link>
                <Link to="/admin-foods" className="hover:text-orange-600 transition-colors">Menu</Link>
                <Link to="/admin-orders" className="hover:text-orange-600 transition-colors">Orders</Link>
              </>
            ) : (
              <>
                <Link to="/" className="hover:text-orange-600 transition-colors">Explore</Link>
                <Link to="/cart" className="hover:text-orange-600 transition-colors flex items-center gap-1">
                  <ShoppingCart size={20} /> Cart
                </Link>
                <Link to="/orders" className="hover:text-orange-600 transition-colors">My Orders</Link>
              </>
            )}

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-red-500 text-red-500 hover:bg-red-50 transition-colors"
            >
              <LogOut size={18} /> Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
