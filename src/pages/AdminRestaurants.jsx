import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { Store, Save, Image as ImageIcon } from "lucide-react";

export default function AdminRestaurants() {
    const [form, setForm] = useState({
        name: "",
        address: "",
        phone: "",
        cuisine: "",
        deliveryTime: "",
        imageUrl: ""
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        // Fetch existing restaurant data for this admin if exists
        const fetchMyRestaurant = async () => {
            try {
                const res = await API.get("/restaurants/my-restaurant");
                if (res.data) {
                    setForm(res.data);
                }
            } catch (err) {
                console.log("No existing restaurant found or error fetching.");
            }
        };
        fetchMyRestaurant();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccess(false);

        try {
            // Create or Update endpoint depending on your backend routes
            if (form._id) {
                await API.put(`/restaurants/${form._id}`, form);
            } else {
                await API.post("/restaurants", form);
            }
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        } catch (err) {
            console.error(err);
            alert("Error saving restaurant details: " + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <Navbar />

            <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2 flex items-center gap-3">
                    <Store className="text-orange-500 w-8 h-8" /> Restaurant Profile
                </h1>
                <p className="text-gray-500 mb-8">This information will be displayed to customers when they explore your restaurant.</p>

                <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col gap-6">

                    {success && (
                        <div className="p-4 bg-green-50 text-green-700 rounded-xl font-bold border border-green-200">
                            Restaurant details saved successfully!
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Restaurant Name</label>
                        <input required name="name" value={form.name} onChange={handleChange} placeholder="e.g. Spicy Bella" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Complete Address</label>
                        <input required name="address" value={form.address} onChange={handleChange} placeholder="123 Food Street, Downtown" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                            <input required name="phone" value={form.phone} onChange={handleChange} placeholder="(555) 123-4567" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Cuisine Types</label>
                            <input required name="cuisine" value={form.cuisine} onChange={handleChange} placeholder="e.g. Italian, Fast Food" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Estimated Delivery Time</label>
                            <input required name="deliveryTime" value={form.deliveryTime} onChange={handleChange} placeholder="e.g. 30-45" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Cover Image URL</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <ImageIcon className="h-5 w-5 text-gray-400" />
                                </div>
                                <input required name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="https://example.com/image.jpg" className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" />
                            </div>
                        </div>
                    </div>

                    {form.imageUrl && (
                        <div className="mt-4">
                            <label className="block text-sm font-bold text-gray-700 mb-2">Cover Image Preview</label>
                            <div className="h-48 rounded-xl overflow-hidden border border-gray-200">
                                <img src={form.imageUrl} alt="Restaurant Cover" className="w-full h-full object-cover" onError={(e) => { e.target.src = "https://via.placeholder.com/800x400?text=Invalid+Image+URL"; }} />
                            </div>
                        </div>
                    )}

                    <div className="pt-6 border-t border-gray-100 flex justify-end">
                        <button disabled={loading} type="submit" className="bg-orange-600 text-white font-bold py-3.5 px-8 flex items-center gap-2 rounded-xl hover:bg-orange-700 transition-colors disabled:opacity-70 shadow-md">
                            <Save className="w-5 h-5" /> {loading ? "Saving..." : "Save Restaurant"}
                        </button>
                    </div>

                </form>
            </main>
        </div>
    );
}
