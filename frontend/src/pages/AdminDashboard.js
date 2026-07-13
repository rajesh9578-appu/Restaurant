import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Utensils, ShoppingBag, PlusCircle, Trash2, Loader2, TrendingUp } from 'lucide-react';
import { toast } from 'react-hot-toast';

const AdminDashboard = () => {
  const [foods, setFoods] = useState([]);
  const [stats, setStats] = useState({ totalItems: 0, totalOrders: 0, revenue: 0 });
  const [loading, setLoading] = useState(true);
  
  const [form, setForm] = useState({
    name: '', price: '', restaurant: '', image: '', time: '', tag: 'Veg'
  });

  const fetchData = async () => {
    try {
      const [foodRes, statsRes] = await Promise.all([
        axios.get('http://127.0.0.1:5000/api/food'),
        axios.get('http://127.0.0.1:5000/api/admin/stats')
      ]);
      setFoods(foodRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Backend-la 'api/food/add' route irukanum
      await axios.post('http://127.0.0.1:5000/api/food/add', { ...form, category: form.tag });
      toast.success("Item added successfully!");
      setForm({ name: '', price: '', restaurant: '', image: '', time: '', tag: 'Veg' });
      fetchData();
    } catch (err) {
      toast.error("Failed to add item");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete panna ok-va bro?")) {
      try {
        await axios.delete(`http://127.0.0.1:5000/api/food/${id}`);
        toast.success("Item removed");
        fetchData();
      } catch (err) {
        toast.error("Delete failed");
      }
    }
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-white">
      <Loader2 className="animate-spin text-orange-500" size={40} />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fafbfc] p-10 font-sans">
      <header className="mb-12">
        <h1 className="text-4xl font-black italic text-slate-900 uppercase tracking-tighter">
          Admin <span className="text-orange-600">Dashboard</span>
        </h1>
      </header>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center gap-6">
          <div className="bg-orange-50 p-5 rounded-3xl text-orange-600"><Utensils size={32}/></div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Items</p>
            <p className="text-4xl font-black italic text-slate-900">{stats.totalItems}</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center gap-6">
          <div className="bg-blue-50 p-5 rounded-3xl text-blue-600"><ShoppingBag size={32}/></div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Orders</p>
            <p className="text-4xl font-black italic text-slate-900">{stats.totalOrders}</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center gap-6">
          <div className="bg-green-50 p-5 rounded-3xl text-green-600"><TrendingUp size={32}/></div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Revenue</p>
            <p className="text-4xl font-black italic text-slate-900">₹{stats.revenue.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* ADD ITEM FORM */}
        <div className="lg:col-span-4 bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 h-fit">
          <h3 className="text-xl font-black italic uppercase mb-8 flex items-center gap-3">
            <PlusCircle className="text-orange-500" /> Add New Item
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" placeholder="Food Name" required className="w-full p-4 bg-slate-50 rounded-2xl font-bold" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            <input type="number" placeholder="Price" required className="w-full p-4 bg-slate-50 rounded-2xl font-bold" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
            <input type="text" placeholder="Restaurant Name" className="w-full p-4 bg-slate-50 rounded-2xl font-bold" value={form.restaurant} onChange={e => setForm({...form, restaurant: e.target.value})} />
            <input type="text" placeholder="Image URL" className="w-full p-4 bg-slate-50 rounded-2xl font-bold" value={form.image} onChange={e => setForm({...form, image: e.target.value})} />
            <button className="w-full bg-slate-900 text-white p-5 rounded-2xl font-black uppercase tracking-widest hover:bg-orange-600">
              Publish to App
            </button>
          </form>
        </div>

        {/* MENU LIST TABLE */}
        <div className="lg:col-span-8 bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b">
                <th className="p-8">Item Details</th>
                <th className="p-8">Price</th>
                <th className="p-8 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {foods.map((food) => (
                <tr key={food._id} className="border-b">
                  <td className="p-8 font-black text-lg">{food.name}</td>
                  <td className="p-8 font-black">₹{food.price}</td>
                  <td className="p-8 text-right">
                    <button onClick={() => handleDelete(food._id)} className="text-red-500"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;