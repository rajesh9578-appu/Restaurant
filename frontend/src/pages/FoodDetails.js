import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Clock, ShoppingCart, ArrowLeft } from 'lucide-react';

const FoodDetails = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Dummy Data for Single View (Real app-la API la irunthu varum)
  const food = {
    id,
    name: "Special Chicken Biryani",
    restaurant: "SS Hyderabad Biryani",
    price: 250,
    rating: 4.5,
    time: "35 mins",
    desc: "Long grain basmati rice cooked with succulent chicken pieces and secret spices. Served with Raitha and Brinjal Curry.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?w=800&q=80"
  };

  const relatedItems = [
    { id: 101, name: "Chicken 65", price: 150, img: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=400" },
    { id: 102, name: "Bread Halwa", price: 60, img: "https://images.unsplash.com/photo-1589113103553-49683399bc44?w=400" },
  ];

  const handleAddToCart = () => {
    if (!user) {
      alert("Please login to add items to cart!");
      navigate('/login');
    } else {
      alert("Item added to cart! 🍔");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-fadeIn">
      <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 mb-6 hover:text-orange-600">
        <ArrowLeft size={20} className="mr-2" /> Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <img src={food.image} className="w-full h-[400px] object-cover rounded-[3rem] shadow-2xl" alt={food.name} />
        
        <div className="space-y-6">
          <span className="bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-bold">Must Try</span>
          <h1 className="text-5xl font-black text-gray-900">{food.name}</h1>
          <p className="text-xl text-gray-500 font-medium">{food.restaurant}</p>
          
          <div className="flex items-center space-x-6 text-gray-600">
            <div className="flex items-center bg-green-500 text-white px-3 py-1 rounded-lg">
              <Star size={16} className="fill-white mr-1" /> {food.rating}
            </div>
            <div className="flex items-center"><Clock size={18} className="mr-1" /> {food.time}</div>
          </div>

          <p className="text-gray-500 leading-relaxed text-lg">{food.desc}</p>
          
          <div className="pt-6 flex items-center justify-between border-t border-gray-100">
            <span className="text-4xl font-black text-gray-900">₹{food.price}</span>
            <button 
              onClick={handleAddToCart}
              className="bg-orange-600 text-white px-10 py-4 rounded-2xl font-bold text-lg flex items-center shadow-lg hover:bg-orange-700 transition-all"
            >
              <ShoppingCart size={22} className="mr-2" /> Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Related Items */}
      <div>
        <h3 className="text-2xl font-bold mb-6">People also ordered</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {relatedItems.map(item => (
            <div key={item.id} className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <img src={item.img} className="w-full h-32 object-cover rounded-2xl mb-3" alt={item.name} />
              <h4 className="font-bold text-gray-800">{item.name}</h4>
              <p className="text-orange-600 font-bold">₹{item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;