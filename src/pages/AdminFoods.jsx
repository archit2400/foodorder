import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { Plus, Edit2, Trash2, Utensils, X, Save } from "lucide-react";

export default function AdminFoods() {
    const [foods, setFoods] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    const [form, setForm] = useState({
        _id: "",
        name: "",
        description: "",
        price: "",
        imageUrl: ""
    });

    useEffect(() => {
        fetchFoods();
    }, []);

    const fetchFoods = async () => {
        try {

            const res = await API.get("/foods/my-restaurant");
            if (res.data) setFoods(res.data);
        } catch (err) {
            console.log("Error fetching foods", err);

            setFoods([
                { _id: "1", name: "Margherita Pizza", price: 14.99, description: "Classic tomato and basil.", imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80" },
                { _id: "2", name: "Garlic Bread", price: 6.99, description: "Oven baked.", imageUrl: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=500&q=80" }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const openForm = (food = null) => {
        if (food) {
            setForm(food);
        } else {
            setForm({ _id: "", name: "", description: "", price: "", imageUrl: "" });
        }
        setIsModalOpen(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            if (form._id) {
                await API.put(`/foods/${form._id}`, form);
            } else {
                await API.post("/foods", form);
            }
            fetchFoods();
            setIsModalOpen(false);
        } catch (err) {
            alert("Mock Save Successful");
            if (!form._id) {
                setFoods([...foods, { ...form, _id: Date.now().toString() }]);
            } else {
                setFoods(foods.map(f => f._id === form._id ? form : f));
            }
            setIsModalOpen(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this menu item?")) {
            try {
                await API.delete(`/foods/${id}`);
                fetchFoods();
            } catch (err) {
                alert("Mock Delete Successful");
                setFoods(foods.filter(f => f._id !== id));
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <Navbar />

            <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
                            <Utensils className="text-orange-500 w-8 h-8" /> Menu Items
                        </h1>
                        <p className="text-gray-500 mt-1">Manage the dishes available at your restaurant.</p>
                    </div>
                    <button
                        onClick={() => openForm()}
                        className="bg-orange-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-orange-700 transition-colors shadow-md flex items-center gap-2"
                    >
                        <Plus className="w-5 h-5" /> Add New Dish
                    </button>
                </div>

                {loading ? (
                    <div className="flex justify-center h-48 items-center">
                        <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-b-4 border-orange-500"></div>
                    </div>
                ) : (
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100">
                                    <th className="py-4 px-6 font-bold text-gray-700">Item Details</th>
                                    <th className="py-4 px-6 font-bold text-gray-700">Price</th>
                                    <th className="py-4 px-6 font-bold text-gray-700 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {foods.length === 0 ? (
                                    <tr>
                                        <td colSpan="3" className="py-12 text-center text-gray-500">
                                            No menu items added yet. Click "Add New Dish" to get started.
                                        </td>
                                    </tr>
                                ) : (
                                    foods.map((food) => (
                                        <tr key={food._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-4">
                                                    <img src={food.imageUrl || "https://via.placeholder.com/150"} alt={food.name} className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                                                    <div>
                                                        <p className="font-bold text-gray-900 text-lg">{food.name}</p>
                                                        <p className="text-sm text-gray-500 line-clamp-1 max-w-xs">{food.description}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6 font-extrabold text-orange-600">₹{parseFloat(food.price).toFixed(2)}</td>
                                            <td className="py-4 px-6 text-right">
                                                <button onClick={() => openForm(food)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors mr-2">
                                                    <Edit2 className="w-5 h-5" />
                                                </button>
                                                <button onClick={() => handleDelete(food._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Form Modal */}
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
                        <div className="bg-white rounded-3xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                    <Utensils className="w-5 h-5 text-orange-500" />
                                    {form._id ? "Edit Dish" : "Add New Dish"}
                                </h2>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-700 bg-white p-1 rounded-full shadow-sm">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <form onSubmit={handleSave} className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Dish Name</label>
                                    <input required name="name" value={form.name} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Price (₹)</label>
                                    <input required type="number" step="0.01" name="price" value={form.price} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                                    <textarea required name="description" value={form.description} onChange={handleChange} rows="3" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none resize-none"></textarea>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Image URL</label>
                                    <input required name="imageUrl" value={form.imageUrl} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none" />
                                </div>

                                {form.imageUrl && (
                                    <div className="mt-2 h-32 rounded-xl overflow-hidden border border-gray-200">
                                        <img src={form.imageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => { e.target.src = "https://via.placeholder.com/400x200?text=Invalid+Image"; }} />
                                    </div>
                                )}

                                <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
                                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors">Cancel</button>
                                    <button type="submit" className="px-6 py-2.5 rounded-xl font-bold text-white bg-orange-600 hover:bg-orange-700 transition-colors flex items-center gap-2 shadow-md">
                                        <Save className="w-4 h-4" /> Save Dish
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
