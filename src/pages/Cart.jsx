import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Utensils } from "lucide-react";

export default function Cart() {
    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem("cart")) || [];
        setCartItems(items);
    }, []);

    const updateQuantity = (id, amount) => {
        const updatedCart = cartItems.map(item => {
            if (item._id === id) {
                const newQuantity = Math.max(1, item.quantity + amount);
                return { ...item, quantity: newQuantity };
            }
            return item;
        });
        setCartItems(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    };

    const removeItem = (id) => {
        const updatedCart = cartItems.filter(item => item._id !== id);
        setCartItems(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    };

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const deliveryFee = cartItems.length > 0 ? 5.99 : 0;
    const total = subtotal + deliveryFee;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <Navbar />

            <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
                    <ShoppingBag className="text-orange-500 w-8 h-8" /> Your Cart
                </h1>

                {cartItems.length === 0 ? (
                    <div className="bg-white rounded-3xl p-16 text-center shadow-sm border border-gray-100 flex flex-col items-center justify-center">
                        <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mb-6">
                            <Utensils className="w-12 h-12 text-orange-300" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
                        <p className="text-gray-500 mb-8">Looks like you haven't added any delicious meals yet.</p>
                        <Link
                            to="/"
                            className="bg-orange-600 text-white font-bold py-3.5 px-8 rounded-full hover:bg-orange-700 transition-colors shadow-md hover:shadow-lg"
                        >
                            Start Exploring
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-8">

                        {/* Cart Items List */}
                        <div className="w-full lg:w-2/3 space-y-4">
                            {cartItems.map((item) => (
                                <div key={item._id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-6 group hover:shadow-md transition-shadow">

                                    <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                                        {(item.imageUrl || item.image) && (
                                            <img src={item.imageUrl || item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        )}
                                    </div>

                                    <div className="flex-grow flex flex-col items-center sm:items-start text-center sm:text-left">
                                        <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                                        <p className="text-gray-500 text-sm mb-2">{item.description}</p>
                                        <p className="text-orange-600 font-extrabold">₹{item.price.toFixed(2)}</p>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center bg-gray-50 rounded-full border border-gray-200">
                                            <button
                                                onClick={() => updateQuantity(item._id, -1)}
                                                className="p-2 text-gray-500 hover:text-orange-600 transition-colors"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="w-8 text-center font-bold text-gray-800">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item._id, 1)}
                                                className="p-2 text-gray-500 hover:text-orange-600 transition-colors"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => removeItem(item._id)}
                                            className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>

                                </div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className="w-full lg:w-1/3">
                            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sticky top-24">
                                <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>

                                <div className="space-y-4 text-gray-600 font-medium">
                                    <div className="flex justify-between">
                                        <span>Subtotal</span>
                                        <span className="text-gray-900">₹{subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Delivery Fee</span>
                                        <span className="text-gray-900">₹{deliveryFee.toFixed(2)}</span>
                                    </div>
                                    <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                                        <span className="text-lg font-bold text-gray-900">Total</span>
                                        <span className="text-2xl font-extrabold text-orange-600">₹{total.toFixed(2)}</span>
                                    </div>
                                </div>

                                <div className="mt-8">
                                    <button
                                        onClick={() => navigate("/checkout")}
                                        className="w-full bg-orange-600 text-white font-bold py-4 rounded-xl hover:bg-orange-700 transition-colors shadow-md hover:shadow-lg flex justify-center items-center gap-2"
                                    >
                                        Proceed to Checkout <ArrowRight className="w-5 h-5" />
                                    </button>
                                    <p className="text-center text-sm text-gray-400 mt-4">Taxes and additional fees may apply.</p>
                                </div>
                            </div>
                        </div>

                    </div>
                )}
            </main>
        </div>
    );
}
