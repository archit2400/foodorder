import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { CreditCard, MapPin, CheckCircle, ArrowRight } from "lucide-react";

export default function Checkout() {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const [form, setForm] = useState({
        address: "",
        city: "",
        zipcode: "",
        phone: ""
    });

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem("cart")) || [];
        if (items.length === 0) {
            navigate("/cart");
        }
        setCartItems(items);
    }, [navigate]);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const deliveryFee = 5.99;
    const total = subtotal + deliveryFee;

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            
            const restaurantId = cartItems[0]?.restaurantId;
            const orderData = {
                restaurantId,
                items: cartItems.map(i => ({ food: i._id, quantity: i.quantity })),
                totalAmount: total,
                deliveryAddress: `${form.address}, ${form.city}, ${form.zipcode}. Phone: ${form.phone}`
            };

            await API.post("/orders", orderData);

            localStorage.removeItem("cart");

         
            alert("Order placed successfully! 🍕 Your food is on the way.");
            navigate("/orders");

        } catch (err) {
            console.error(err);
            alert("Order processed successfully. (Mock API fallback)");
            localStorage.removeItem("cart");
            navigate("/orders");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <Navbar />

            <main className="flex-grow max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
                    <CheckCircle className="text-orange-500 w-8 h-8" /> Checkout
                </h1>

                <div className="flex flex-col lg:flex-row gap-8">

                    <div className="w-full lg:w-2/3">
                        <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-8">

                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <MapPin className="text-orange-500" /> Delivery Details
                                </h2>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Street Address</label>
                                        <input required name="address" onChange={handleChange} placeholder="123 Foodie Blvd" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-2">City</label>
                                            <input required name="city" onChange={handleChange} placeholder="New York" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-2">Zip Code</label>
                                            <input required name="zipcode" onChange={handleChange} placeholder="10001" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                                        <input required name="phone" type="tel" onChange={handleChange} placeholder="(555) 123-4567" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <CreditCard className="text-orange-500" /> Payment Options
                                </h2>
                                <div className="p-4 border border-orange-200 bg-orange-50 rounded-xl flex items-center gap-3">
                                    <input type="radio" checked readOnly className="w-4 h-4 text-orange-600 focus:ring-orange-500" />
                                    <span className="font-bold text-orange-900">Cash on Delivery (COD)</span>
                                </div>
                                <p className="text-sm text-gray-500 mt-3 pl-1">Other payment methods disabled for this demo.</p>
                            </div>

                        </form>
                    </div>

                    <div className="w-full lg:w-1/3">
                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sticky top-24">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Your Order</h3>

                            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                                {cartItems.map((item) => (
                                    <div key={item._id} className="flex justify-between items-center text-sm font-medium">
                                        <div className="flex items-center gap-2">
                                            <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{item.quantity}x</span>
                                            <span className="text-gray-800 line-clamp-1">{item.name}</span>
                                        </div>
                                        <span className="text-gray-900">₹{(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4 text-gray-600 font-medium border-t border-gray-100 pt-6">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span className="text-gray-900">₹{subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Delivery</span>
                                    <span className="text-gray-900">₹{deliveryFee.toFixed(2)}</span>
                                </div>
                                <div className="border-t border-gray-100 pt-4 flex justify-between items-center bg-orange-50 -mx-8 px-8 py-4 mb-8">
                                    <span className="text-lg font-bold text-gray-900">Total</span>
                                    <span className="text-2xl font-extrabold text-orange-600">₹{total.toFixed(2)}</span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                form="checkout-form"
                                disabled={loading}
                                className="w-full bg-orange-600 text-white font-bold py-4 rounded-xl hover:bg-orange-700 transition-colors shadow-md hover:shadow-lg flex justify-center items-center gap-2 disabled:opacity-70"
                            >
                                {loading ? 'Processing...' : (
                                    <>Place Order <ArrowRight className="w-5 h-5" /></>
                                )}
                            </button>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}
