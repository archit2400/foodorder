import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Mail, Lock, ArrowRight } from "lucide-react";
import API from "../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);

      if (res.data.user.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-grow flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex w-full max-w-5xl">

        
          <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-orange-400 to-orange-600 p-12 flex-col justify-between text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10 z-0"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-800/20 rounded-full blur-3xl transform -translate-x-1/4 translate-y-1/4"></div>

            <div className="relative z-10">
              <h2 className="text-4xl font-extrabold mb-4">Welcome Back! 👋</h2>
              <p className="text-lg text-orange-100 mb-8">
                Log in to access your favorite foods, track orders, or manage your restaurant.
              </p>
            </div>

            <div className="relative z-10 bg-white/20 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <p className="italic text-orange-50 font-medium leading-relaxed">
                "Foodie has completely transformed how I get my meals. Fast, reliable, and always highly delicious!"
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 font-bold">JD</div>
                <div>
                  <p className="font-bold text-sm">John Doe</p>
                  <p className="text-xs text-orange-200">Foodie Member since 2025</p>
                </div>
              </div>
            </div>
          </div>

      
          <div className="w-full lg:w-1/2 p-10 md:p-16 flex flex-col justify-center">
            <div className="max-w-md w-full mx-auto">
              <div className="text-center lg:text-left mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Login to your account</h2>
                <p className="text-gray-500 font-medium">Please enter your details to sign in.</p>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg text-sm font-medium">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="Your Email"
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      name="password"
                      type="password"
                      required
                      placeholder="Your Password"
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input id="remember-me" type="checkbox" className="h-4 w-4 text-orange-500 focus:ring-orange-500 border-gray-300 rounded cursor-pointer" />
                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-600 cursor-pointer">
                      Remember me
                    </label>
                  </div>
                  <div className="text-sm">
                    <a href="#" className="font-bold text-orange-600 hover:text-orange-500">
                      Forgot password?
                    </a>
                  </div>
                </div>

                <button
                  disabled={loading}
                  className="w-full bg-orange-600 text-white font-bold py-3.5 px-4 rounded-xl hover:bg-orange-700 focus:ring-4 focus:ring-orange-200 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {loading ? 'Signing in...' : (
                    <>Sign In <ArrowRight className="w-5 h-5" /></>
                  )}
                </button>
              </form>

              <p className="text-center mt-8 text-gray-600 font-medium">
                Don’t have an account?{" "}
                <Link to="/register" className="text-orange-600 font-bold hover:underline">
                  Create one now
                </Link>
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
