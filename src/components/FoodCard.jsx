import { Plus, Check } from "lucide-react";
import { useState } from "react";

export default function FoodCard({ food, onAddToCart }) {
    const [added, setAdded] = useState(false);

    const handleAdd = () => {
        onAddToCart(food);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000); // Reset animation after 2s
    };

    return (
        <div className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col sm:flex-row gap-4 h-full">
            <div className="w-full sm:w-1/3 aspect-square sm:aspect-auto rounded-xl overflow-hidden shrink-0">
                <img
                    src={food.imageUrl || food.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"}
                    alt={food.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
            </div>
            <div className="flex flex-col flex-grow justify-between">
                <div>
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg text-gray-900 leading-tight">{food.name}</h3>
                        <span className="bg-green-100 text-green-700 font-extrabold px-3 py-1 rounded-lg text-sm ml-2 shrink-0">₹{food.price}</span>
                    </div>
                    <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                        {food.description || "A delicious and freshly prepared hot meal waiting for you."}
                    </p>
                </div>

                <button
                    onClick={handleAdd}
                    disabled={added}
                    className={`w-full py-2.5 rounded-xl font-bold flex flex-row items-center justify-center gap-2 transition-all ${added
                        ? "bg-green-500 text-white shadow-md"
                        : "bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white border border-orange-100 hover:border-orange-600 hover:shadow-lg active:scale-95"
                        }`}
                >
                    {added ? (
                        <><Check className="w-5 h-5" /> Added to Cart</>
                    ) : (
                        <><Plus className="w-5 h-5" /> Add to Cart</>
                    )}
                </button>
            </div>
        </div>
    );
}
