import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { User, Store, Mail, Lock, UserCircle, ArrowRight } from "lucide-react";
import API from "../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user"
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRoleSelect = (role) => {
    setForm({ ...form, role });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await API.post("/auth/register", form);
      alert("Account created successfully! Please login.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "An error occurred during registration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-grow flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex w-full max-w-5xl">

          {/* Left Side - Form */}
          <div className="w-full lg:w-1/2 p-10 md:p-14 flex flex-col justify-center">
            <div className="max-w-md w-full mx-auto">
              <div className="text-center lg:text-left mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Create an account</h2>
                <p className="text-gray-500 font-medium">Join Foodie to order or sell amazing food.</p>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg text-sm font-medium">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">

               
                <div className="mb-6">
                  <label className="block text-sm font-bold text-gray-700 mb-3">I am a...</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => handleRoleSelect("user")}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${form.role === "user"
                          ? "border-orange-500 bg-orange-50 text-orange-700"
                          : "border-gray-200 hover:border-orange-200 text-gray-500 hover:bg-gray-50"
                        }`}
                    >
                      <User className={`w-8 h-8 mb-2 ${form.role === "user" ? "text-orange-500" : "text-gray-400"}`} />
                      <span className="font-bold text-sm">Customer</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRoleSelect("admin")}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${form.role === "admin"
                          ? "border-orange-500 bg-orange-50 text-orange-700"
                          : "border-gray-200 hover:border-orange-200 text-gray-500 hover:bg-gray-50"
                        }`}
                    >
                      <Store className={`w-8 h-8 mb-2 ${form.role === "admin" ? "text-orange-500" : "text-gray-400"}`} />
                      <span className="font-bold text-sm">Restaurant Owner</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <UserCircle className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder={form.role === "user" ? "John Doe" : "Business Name"}
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                      onChange={handleChange}
                    />
                  </div>
                </div>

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
                      placeholder="••••••••"
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <button
                  disabled={loading}
                  className="w-full bg-orange-600 text-white font-bold py-3.5 px-4 rounded-xl hover:bg-orange-700 focus:ring-4 focus:ring-orange-200 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-70"
                >
                  {loading ? 'Creating Account...' : (
                    <>Sign Up <ArrowRight className="w-5 h-5" /></>
                  )}
                </button>
              </form>

              <p className="text-center mt-8 text-gray-600 font-medium">
                Already have an account?{" "}
                <Link to="/login" className="text-orange-600 font-bold hover:underline">
                  Log in instead
                </Link>
              </p>
            </div>
          </div>

          {/* Right Side - Image/Branding */}
          <div className="hidden lg:flex w-1/2 bg-gradient-to-tr from-orange-400 to-orange-500 p-12 flex-col justify-end text-white relative overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80" alt="Food background" className="w-full h-full object-cover mix-blend-overlay opacity-50" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent z-10"></div>

            <div className="relative z-20 mb-8">
              <h2 className="text-4xl font-extrabold mb-4 leading-tight">Join the Foodie Community</h2>
              <p className="text-lg text-gray-200">
                Whether you want to order piping hot meals directly to your door, or grow your restaurant's delivery numbers, Foodie makes it easy.
              </p>
            </div>

            <div className="relative z-20 flex gap-4">
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex-1">
                <h3 className="font-bold text-xl mb-1 flex items-center gap-2"><User size={20} /> For Customers</h3>
                <p className="text-sm text-gray-300">Fast delivery, endless choices, easy tracking.</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex-1">
                <h3 className="font-bold text-xl mb-1 flex items-center gap-2"><Store size={20} /> For Owners</h3>
                <p className="text-sm text-gray-300">Expand your reach, unified dashboard, more revenue.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
