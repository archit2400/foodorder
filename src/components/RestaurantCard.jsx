import { Link } from "react-router-dom";
import { Star, MapPin, Clock, Utensils } from "lucide-react";

export default function RestaurantCard({ restaurant }) {
    return (
        <Link
            to={`/restaurant/${restaurant._id || restaurant.id}`}
            className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full"
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={restaurant.imageUrl || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"}
                    alt={restaurant.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 flex items-center gap-1 rounded-lg text-sm font-bold shadow-sm">
                    <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
                    {restaurant.rating || "4.5"}
                </div>
            </div>

            <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{restaurant.name}</h3>

                <div className="text-gray-500 text-sm flex items-center gap-1 mb-2">
                    <Utensils className="w-4 h-4" />
                    {restaurant.cuisine || "Multi-Cuisine"}
                </div>

                <div className="text-gray-500 text-sm flex items-center gap-1 mb-4">
                    <MapPin className="w-4 h-4" />
                    <span className="truncate">{restaurant.address || "Local Delivery"}</span>
                </div>

                <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center text-sm">
                    <span className="flex items-center gap-1 text-gray-600 font-medium bg-gray-50 px-3 py-1.5 rounded-full">
                        <Clock className="w-4 h-4 text-orange-500" />
                        {restaurant.deliveryTime || "30-45"} mins
                    </span>
                    <span className="text-orange-600 font-bold group-hover:translate-x-1 transition-transform inline-block">
                        View Menu →
                    </span>
                </div>
            </div>
        </Link>
    );
}
