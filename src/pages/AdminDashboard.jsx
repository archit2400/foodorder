import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { DollarSign, ShoppingBag, Store, Utensils, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        revenue: 0,
        totalOrders: 0,
        activeMenuItems: 0
    });

    useEffect(() => {
        
        setStats({
            revenue: 15288,
            totalOrders: 2,
            activeMenuItems: 10
        });
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <Navbar />

            <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Owner Dashboard</h1>
                <p className="text-gray-500 mb-8">Welcome back! Here's what's happening at your restaurant today.</p>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center gap-6 relative overflow-hidden group">
                        <div className="absolute -right-6 -top-6 w-24 h-24 bg-green-50 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
                        <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center relative z-10 shrink-0">
                            <DollarSign className="w-8 h-8 text-green-600" />
                        </div>
                        <div className="relative z-10">
                            <p className="text-gray-500 font-medium mb-1">Today's Revenue</p>
                            <h3 className="text-3xl font-extrabold text-gray-900">₹{stats.revenue.toFixed(2)}</h3>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center gap-6 relative overflow-hidden group">
                        <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-50 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
                        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center relative z-10 shrink-0">
                            <ShoppingBag className="w-8 h-8 text-blue-600" />
                        </div>
                        <div className="relative z-10">
                            <p className="text-gray-500 font-medium mb-1">Total Orders</p>
                            <h3 className="text-3xl font-extrabold text-gray-900">{stats.totalOrders}</h3>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex items-center gap-6 relative overflow-hidden group">
                        <div className="absolute -right-6 -top-6 w-24 h-24 bg-orange-50 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
                        <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center relative z-10 shrink-0">
                            <Utensils className="w-8 h-8 text-orange-600" />
                        </div>
                        <div className="relative z-10">
                            <p className="text-gray-500 font-medium mb-1">Active Menu Items</p>
                            <h3 className="text-3xl font-extrabold text-gray-900">{stats.activeMenuItems}</h3>
                        </div>
                    </div>

                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

                    <Link to="/admin-restaurants" className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-md hover:border-orange-200 transition-all group items-center flex flex-col text-center">
                        <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-600 transition-colors">
                            <Store className="w-8 h-8 text-orange-600 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">My Restaurant</h3>
                        <p className="text-gray-500 text-sm">Update profile, banner image, and operating timings.</p>
                    </Link>

                    <Link to="/admin-foods" className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-md hover:border-orange-200 transition-all group items-center flex flex-col text-center">
                        <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-600 transition-colors">
                            <Utensils className="w-8 h-8 text-orange-600 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Manage Menu</h3>
                        <p className="text-gray-500 text-sm">Add new dishes, update prices, or remove unavailable items.</p>
                    </Link>

                    <Link to="/admin-orders" className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-md hover:border-orange-200 transition-all group items-center flex flex-col text-center">
                        <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-600 transition-colors">
                            <ShoppingBag className="w-8 h-8 text-orange-600 group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Live Orders</h3>
                        <p className="text-gray-500 text-sm">Accept new orders, update preparation status, dispatch.</p>
                    </Link>

                </div>
            </main>
        </div>
    );
}
