import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { ShoppingBag, ChevronDown, CheckCircle, Package } from "lucide-react";

export default function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
        
            const res = await API.get("/orders/restaurant-orders");
            if (res.data) setOrders(res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
        } catch (err) {
            console.log("Error fetching real orders", err);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            await API.put(`/orders/${orderId}/status`, { status: newStatus });
            fetchOrders();
        } catch (err) {
            
            setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
        }
    };

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'delivered': return 'bg-green-100 text-green-700 border-green-200';
            case 'preparing': return 'bg-orange-100 text-orange-700 border-orange-200';
            case 'on the way': return 'bg-blue-100 text-blue-700 border-blue-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <Navbar />

            <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
                            <ShoppingBag className="text-orange-500 w-8 h-8" /> Live Orders
                        </h1>
                        <p className="text-gray-500 mt-1">Manage incoming orders and update delivery status.</p>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center h-48 items-center">
                        <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-b-4 border-orange-500"></div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.length === 0 ? (
                            <div className="bg-white rounded-3xl p-16 text-center shadow-sm border border-gray-100">
                                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                <h2 className="text-2xl font-bold text-gray-800">No active orders</h2>
                                <p className="text-gray-500">When customers place orders, they will appear here.</p>
                            </div>
                        ) : (
                            orders.map((order) => (
                                <div key={order._id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-gray-100 pb-6 mb-6">

                                        <div className="flex-grow">
                                            <div className="flex items-center gap-4 mb-2">
                                                <h3 className="text-xl font-bold text-gray-900">Order {order._id}</h3>
                                                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium">
                                                    {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Customer Details</p>
                                                    <p className="font-bold text-gray-800">{order.user?.name}</p>
                                                    <p className="text-sm text-gray-600">{order.user?.phone}</p>
                                                </div>
                                                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Delivery Address</p>
                                                    <p className="text-sm text-gray-800 font-medium">{order.deliveryAddress}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="md:w-64 shrink-0 flex flex-col items-start md:items-end gap-3 text-left md:text-right border-t md:border-t-0 border-gray-100 pt-4 md:pt-0">
                                            <div className="w-full">
                                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Update Status</p>
                                                <select
                                                    value={order.status}
                                                    onChange={(e) => updateStatus(order._id, e.target.value)}
                                                    className={`w-full appearance-none px-4 py-2.5 rounded-xl font-bold text-sm border outline-none cursor-pointer text-center md:text-right ${getStatusColor(order.status)}`}
                                                >
                                                    <option value="Preparing">Preparing</option>
                                                    <option value="On the way">On the way</option>
                                                    <option value="Delivered">Delivered</option>
                                                </select>
                                            </div>
                                            <div className="mt-2 w-full text-left md:text-right">
                                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Total Bill</p>
                                                <p className="text-3xl font-extrabold text-orange-600">₹{order.totalAmount?.toFixed(2)}</p>
                                            </div>
                                        </div>

                                    </div>

                                    <div>
                                        <p className="font-bold text-gray-800 text-sm mb-3 uppercase tracking-wide">Order Summary</p>
                                        <div className="bg-gray-50 rounded-xl border border-gray-100 p-4">
                                            {order.items?.map((item, idx) => (
                                                <div key={idx} className="flex items-center text-gray-700 text-sm py-1 border-b border-gray-100 last:border-0">
                                                    <span className="w-8 font-extrabold text-gray-900">{item.quantity}x</span>
                                                    <span className="font-medium">{item.name || item.food?.name || "Unknown Item"}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}
