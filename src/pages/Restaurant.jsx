import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import FoodCard from "../components/FoodCard";
import { defaultMenu } from "../assets/menuData";
import API from "../services/api";
import { MapPin, Star, Clock, Info, UtensilsCrossed } from "lucide-react";

export default function Restaurant() {
    const { id } = useParams();
    const [restaurant, setRestaurant] = useState(null);
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRestaurantData = async () => {
            try {
                const resRes = await API.get(`/restaurants/${id}`);
                setRestaurant(resRes.data);
            } catch (err) {
                console.error("Failed to fetch restaurant data", err);
            }

            let ownerFoods = [];
            try {
                const resFoods = await API.get(`/foods/${id}`);
                ownerFoods = resFoods.data || [];
            } catch (err) {
                console.error("Failed to fetch owner foods data", err);
            }

            // Combine default menu items and owner foods
            setFoods([...defaultMenu, ...ownerFoods]);
            setLoading(false);
        };
        fetchRestaurantData();
    }, [id]);


    const handleAddToCart = (food) => {
        // Basic local storage cart logic
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        // Check if adding from the same restaurant
        if (cart.length > 0 && cart[0].restaurantId !== id) {
            // Ideally we warn the user, but for simplicity, clear it or allow it
            const confirmClear = window.confirm("Your cart has items from another restaurant. Clear cart and add this item?");
            if (confirmClear) {
                cart = [];
            } else {
                return;
            }
        }

        const existingItem = cart.find(item => item._id === food._id || item.id === food.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            // Ensure compatibility with items having `id` vs `_id`
            const itemToAdd = { ...food, _id: food._id || food.id, restaurantId: id, quantity: 1 };
            cart.push(itemToAdd);
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        // Trigger custom event for Navbar cart icon if we had one
        window.dispatchEvent(new Event("cartUpdated"));
    };

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col bg-gray-50">
                <Navbar />
                <div className="flex-grow flex justify-center items-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-orange-500"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 font-sans pb-20">
            <Navbar />

            {/* Restaurant Header */}
            <div className="w-full bg-white border-b border-gray-200">
                <div className="h-64 md:h-80 w-full relative">
                    <img src={restaurant?.imageUrl} alt={restaurant?.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
                    <div className="absolute bottom-6 left-0 w-full">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">{restaurant?.name}</h1>
                            <p className="text-gray-200 text-lg md:text-xl font-medium mb-4 flex items-center gap-2">
                                <UtensilsCrossed className="w-5 h-5 text-orange-400" /> {restaurant?.cuisine}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap gap-6 text-gray-700 font-medium">
                    <div className="flex items-center gap-2 bg-orange-50 text-orange-700 px-4 py-2 rounded-full">
                        <Star className="w-5 h-5 fill-current" /> <span className="font-bold">{restaurant?.rating}</span> (1.2k Ratings)
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-gray-400" /> {restaurant?.deliveryTime} mins
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-gray-400" /> {restaurant?.address}
                    </div>
                    {restaurant?.description && (
                        <div className="w-full mt-2 text-gray-500 italic flex items-start gap-2 max-w-3xl">
                            <Info className="w-5 h-5 flex-shrink-0 mt-0.5" /> {restaurant.description}
                        </div>
                    )}
                </div>
            </div>

            {/* Menu Section */}
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mt-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-2">
                    Menu Options
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {foods.map(food => (
                        <FoodCard key={food._id || food.id} food={food} onAddToCart={handleAddToCart} />
                    ))}
                </div>
            </div>
        </div>
    );
}
