import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Clock, Star, ShoppingBag, UtensilsCrossed, IndianRupee, Filter } from 'lucide-react';

const Menu = ({ user, searchQuery }) => {
  const navigate = useNavigate();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Popular', 'Combos', 'Juices', 'Desserts'];

  // --- 1. Fetch Food Data ---
  useEffect(() => {
    const fetchFoods = async () => {
      try {
        setLoading(true);
        // category query parameter add pannirukkom
        const res = await axios.get(`http://127.0.0.1:5000/api/food`);
        setFoods(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching menu:", err);
        toast.error("Failed to load menu items!"); 
        setLoading(false);
      }
    };
    fetchFoods();
  }, []);

  // --- 2. Combined Filter Logic (Search + Category) ---
  const filteredFoods = foods.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchQuery?.toLowerCase() || "");
    const matchesCategory = activeCategory === 'All' || food.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // --- 3. Updated Add to Cart Logic (With Auth Check) ---
  const handleAddToCart = (food) => {
    // Check if user is logged in
    if (!user) {
      toast.error("Please login to add items to cart! 🛡️");
      navigate('/auth'); // Redirect to login
      return;
    }

    // Logic for adding to localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item._id === food._id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...food, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    toast.success(`${food.name} added to cart! 🛒`);
    
    // Refresh page or trigger state update in Navbar if needed
    window.dispatchEvent(new Event("storage")); 
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-orange-600 border-solid"></div>
        <p className="mt-4 text-gray-600 font-bold tracking-tight text-lg animate-pulse">Loading Delicious Food...</p>
      </div>
    );
  }

  return (
    <div className="bg-[#fafafa] min-h-screen p-6 md:p-12">
      {/* --- HEADER & CATEGORIES --- */}
      <div className="max-w-7xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-2 italic tracking-tighter uppercase">
          Most Popular <span className="text-orange-600">Dishes</span>
        </h1>
        <p className="text-gray-500 font-medium italic mb-8">Explore the best meals from top-rated restaurants</p>

        {/* --- CATEGORY PILLS --- */}
        <div className="flex flex-wrap gap-3 items-center">
          <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2 px-4 mr-2">
            <Filter size={16} className="text-orange-600" />
            <span className="text-xs font-black uppercase tracking-widest text-gray-400">Filters</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
                activeCategory === cat 
                ? 'bg-orange-600 text-white shadow-lg shadow-orange-200 scale-105' 
                : 'bg-white text-gray-400 hover:bg-gray-100 border border-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* --- FOOD GRID --- */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredFoods.length > 0 ? (
          filteredFoods.map((item) => (
            <div key={item._id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-gray-100 group">
              
              {/* Image Section */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-2xl flex items-center gap-1 shadow-sm border border-white">
                  <Star size={14} className="fill-orange-500 text-orange-500" />
                  <span className="text-xs font-black text-gray-800">4.5</span>
                </div>
                {item.tag && (
                  <div className="absolute top-5 right-5 bg-orange-600 text-white px-3 py-1.5 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg">
                    {item.tag}
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-2">
                   <h3 className="text-2xl font-black text-gray-900 leading-none italic uppercase tracking-tighter">{item.name}</h3>
                   <span className="text-[9px] bg-slate-100 px-2 py-1 rounded-md font-black text-slate-400 uppercase">{item.category}</span>
                </div>
                
                <p className="text-gray-400 text-sm font-bold flex items-center gap-1 mb-6 italic">
                  <UtensilsCrossed size={14} className="text-orange-600" /> {item.restaurant}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-dashed border-gray-100">
                  <div className="flex flex-col">
                    <span className="text-gray-300 text-[10px] font-black uppercase tracking-[0.2em] leading-none mb-1">Price</span>
                    <span className="text-2xl font-black text-gray-900 flex items-center">
                      <IndianRupee size={18} className="text-orange-600" />{item.price}
                    </span>
                  </div>
                  
                  <div className="flex flex-col items-end">
                    <span className="text-gray-300 text-[10px] font-black uppercase tracking-[0.2em] leading-none mb-2">Delivery</span>
                    <div className="flex items-center gap-1 text-gray-900 font-black text-xs bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
                      <Clock size={14} className="text-orange-600" />
                      {item.time || "15"} mins
                    </div>
                  </div>
                </div>

                {/* --- DYNAMIC BUTTON: Check User --- */}
                {user?.role !== 'admin' ? (
                  <button 
                    onClick={() => handleAddToCart(item)}
                    className="w-full mt-8 bg-gray-900 text-white py-4 rounded-[1.5rem] font-black flex items-center justify-center gap-2 hover:bg-orange-600 transition-all shadow-lg shadow-gray-200 uppercase text-xs tracking-widest active:scale-95"
                  >
                    <ShoppingBag size={18} /> ADD TO CART
                  </button>
                ) : (
                  <div className="w-full mt-8 py-4 bg-gray-50 border-2 border-dashed border-gray-200 rounded-[1.5rem] text-center">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] italic">Admin View Only</p>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
             <UtensilsCrossed size={48} className="mx-auto text-gray-200 mb-4" />
             <h2 className="text-2xl font-black text-gray-300 italic uppercase">No Items Found</h2>
             <p className="text-gray-400 font-bold mt-2">Try searching for something else!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;