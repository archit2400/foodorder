import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { Package, Clock, CheckCircle, ChefHat, MapPin, Search } from "lucide-react";
import { Link } from "react-router-dom";

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await API.get("/orders/user");
                if (res.data) {
                    // Sort descending by created date
                    setOrders(res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
                }
            } catch (err) {
                console.error("Failed to fetch real orders", err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);



    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'delivered': return 'bg-green-100 text-green-700';
            case 'preparing': return 'bg-orange-100 text-orange-700';
            case 'on the way': return 'bg-blue-100 text-blue-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getStatusIcon = (status) => {
        switch (status.toLowerCase()) {
            case 'delivered': return <CheckCircle className="w-4 h-4" />;
            case 'preparing': return <ChefHat className="w-4 h-4" />;
            case 'on the way': return <MapPin className="w-4 h-4" />;
            default: return <Clock className="w-4 h-4" />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <Navbar />

            <main className="flex-grow max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
                <div className="flex justify-between items-end mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
                        <Package className="text-orange-500 w-8 h-8" /> My Orders
                    </h1>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-orange-500"></div>
                    </div>
                ) : orders.length === 0 ? (
                    <div className="bg-white rounded-3xl p-16 text-center shadow-sm border border-gray-100 flex flex-col items-center justify-center">
                        <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mb-6">
                            <Search className="w-10 h-10 text-orange-300" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">No orders found</h2>
                        <p className="text-gray-500 mb-8">You haven't placed any orders yet. Let's fix that!</p>
                        <Link
                            to="/"
                            className="bg-orange-600 text-white font-bold py-3.5 px-8 rounded-full hover:bg-orange-700 transition-colors shadow-md hover:shadow-lg"
                        >
                            Start Exploring
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order._id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-4 mb-4">
                                    <div>
                                        <div className="flex items-center gap-3 mb-1">
                                            <h3 className="text-xl font-bold text-gray-900">{order.restaurantId?.name || "Restaurant Name"}</h3>
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${getStatusColor(order.status)}`}>
                                                {getStatusIcon(order.status)} {order.status}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-500">
                                            Order ID: {order._id} • {new Date(order.createdAt).toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="text-left md:text-right">
                                        <p className="text-gray-500 text-sm mb-1">Total Amount</p>
                                        <p className="text-2xl font-extrabold text-orange-600">₹{order.totalAmount?.toFixed(2)}</p>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <p className="font-bold text-gray-800 text-sm mb-3">Items Ordered:</p>
                                    {order.items?.map((item, idx) => (
                                        <div key={idx} className="flex items-center text-gray-600 text-sm">
                                            <span className="w-6 font-bold text-gray-900">{item.quantity}x</span>
                                            <span>{item.name || item.food?.name || "Unknown Item"}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
                                    <button className="text-orange-600 font-bold hover:bg-orange-50 px-5 py-2 rounded-xl transition-colors">
                                        Reorder
                                    </button>
                                    <button className="text-gray-600 font-bold hover:bg-gray-50 px-5 py-2 rounded-xl transition-colors ml-2">
                                        Get Help
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
