import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import RestaurantCard from "../components/RestaurantCard";
import { Search, ChevronRight, UtensilsCrossed } from "lucide-react";
import API from "../services/api";

export default function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const res = await API.get("/restaurants");
        if (res.data) {
          setRestaurants(res.data);
        }
      } catch (err) {
        console.error("Failed to fetch restaurants", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurants();
  }, []);


  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />


      <section className="relative bg-orange-50 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
          <div className="absolute top-48 -left-24 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse" style={{ animationDelay: "2s" }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-28 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-8">
              Craving Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500 shadow-sm">Delicious?</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed font-medium">
              Get the best food from top restaurants delivered straight to your doorstep. Hot, fresh, and lightning fast. 🚀
            </p>


            <div className="bg-white p-2 rounded-full shadow-xl flex items-center max-w-2xl mx-auto border border-gray-100 hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1">
              <div className="pl-5 text-orange-500">
                <Search className="w-6 h-6" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for restaurants or cuisines..."
                className="w-full py-4 px-4 outline-none text-gray-700 bg-transparent placeholder-gray-400 font-medium"
              />
              <button
                onClick={() => {
                  document.getElementById('restaurants-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold py-3.5 px-8 rounded-full hover:from-orange-600 hover:to-orange-700 transition-all shadow-md active:scale-95"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </section>


      <section id="restaurants-section" className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-20 flex-grow">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              <span className="bg-orange-100 text-orange-600 p-2 rounded-xl"><UtensilsCrossed size={24} /></span>
              Popular Near You
            </h2>
            <p className="text-gray-500 text-lg">Explore the most loved delivery spots in your area</p>
          </div>
          <button className="text-orange-600 font-bold hover:text-orange-700 flex items-center gap-1 group bg-orange-50 px-5 py-2.5 rounded-full hover:bg-orange-100 transition-colors">
            View All <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-orange-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {restaurants
              .filter(restaurant =>
                restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (restaurant.cuisine && restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase()))
              )
              .map(restaurant => (
                <RestaurantCard key={restaurant._id || restaurant.id} restaurant={restaurant} />
              ))}
            {restaurants.filter(restaurant =>
              restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              (restaurant.cuisine && restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase()))
            ).length === 0 && (
                <div className="col-span-full py-12 text-center text-gray-500">
                  <span className="text-xl font-bold block mb-2">No restaurants found</span>
                  Try adjusting your search query.
                </div>
              )}
          </div>
        )}
      </section>


      <footer className="bg-gray-900 text-gray-400 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <UtensilsCrossed className="text-orange-500" /> Foodie<span className="text-orange-500">.</span>
            </p>
            <div className="flex space-x-8 font-medium">
              <a href="#" className="hover:text-white transition-colors">About</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
              <a href="#" className="hover:text-white transition-colors">Careers</a>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>© 2026 Foodie Delivery Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
