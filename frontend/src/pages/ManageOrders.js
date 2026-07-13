import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingBag, Clock, CheckCircle, Truck, Package, Search, AlertCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // --- 1. Fetch Orders from Backend ---
  const fetchOrders = async () => {
    try {
      // Inga unga backend URL correct-ah irukanum
      const res = await axios.get('http://127.0.0.1:5000/api/orders/all');
      setOrders(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Fetch Error:", err);
      // Inga dhaan unga popup error trigger aagudhu
      toast.error("Orders load aagala bro! Backend check pannunga.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    // Live update-ku 20 seconds oru murai refresh
    const interval = setInterval(fetchOrders, 20000);
    return () => clearInterval(interval);
  }, []);

  // --- 2. Update Order Status ---
  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await axios.patch(`http://127.0.0.1:5000/api/orders/${orderId}/status`, { 
        status: newStatus 
      });
      toast.success(`Order Status: ${newStatus}`);
      fetchOrders(); // UI-ah refresh panna
    } catch (err) {
      toast.error("Status update panna mudiyala!");
    }
  };

  // --- 3. Filter Orders (Search logic) ---
  const filteredOrders = orders.filter(order => 
    order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.userName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-screen">
      <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="font-black italic text-slate-400">LOADING ORDERS...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 italic uppercase tracking-tighter">
              Manage <span className="text-orange-600">Orders</span>
            </h1>
            <p className="text-slate-500 font-bold mt-1 uppercase text-xs tracking-widest">Real-time tracking of all customer orders</p>
          </div>

          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search Order ID or Name..." 
              className="w-full pl-12 pr-6 py-4 bg-white rounded-2xl shadow-sm border border-slate-200 outline-none focus:border-orange-500 font-bold transition-all"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* ORDERS LIST */}
        <div className="bg-white rounded-[3rem] shadow-xl border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
            <h2 className="text-xl font-black italic uppercase text-slate-800">Active Deliveries</h2>
            <div className="flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full">
               <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
               <span className="text-[10px] font-black text-blue-600 uppercase">{orders.length} Live Orders</span>
            </div>
          </div>

          <div className="p-8 space-y-6">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <div key={order._id} className="group bg-white p-8 rounded-[2.5rem] border border-slate-100 hover:border-orange-200 hover:shadow-2xl hover:shadow-orange-100 transition-all">
                  <div className="flex flex-col lg:flex-row justify-between gap-8">
                    
                    {/* Customer & Items Info */}
                    <div className="flex gap-6">
                      <div className="bg-orange-50 p-6 rounded-[2rem] text-orange-600 h-fit">
                        <Package size={32} />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-[10px] font-black bg-slate-900 text-white px-3 py-1 rounded-lg uppercase">#{order._id.slice(-6)}</span>
                          <span className="text-slate-400 text-xs font-bold uppercase tracking-widest italic">{new Date(order.createdAt).toLocaleTimeString()}</span>
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 mb-4 uppercase italic tracking-tight">{order.userName}</h3>
                        
                        <div className="flex flex-wrap gap-2">
                          {order.items.map((item, idx) => (
                            <span key={idx} className="bg-slate-50 border border-slate-100 px-4 py-2 rounded-xl text-xs font-bold text-slate-600">
                              {item.name} <span className="text-orange-600 ml-1">x{item.quantity}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Status & Actions */}
                    <div className="flex flex-col items-end justify-between gap-6">
                      <div className="text-right">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Amount</p>
                        <p className="text-3xl font-black text-slate-900 italic">₹{order.totalAmount}</p>
                      </div>

                      <div className="flex flex-col items-end gap-4">
                        <span className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-600' : 
                          order.status === 'Out for Delivery' ? 'bg-blue-100 text-blue-600' :
                          'bg-orange-100 text-orange-600 animate-pulse'
                        }`}>
                          {order.status}
                        </span>

                        {/* Status Buttons */}
                        <div className="flex gap-2 p-2 bg-slate-50 rounded-2xl border border-slate-100">
                          <button 
                            onClick={() => handleStatusUpdate(order._id, 'Preparing')}
                            className="p-3 hover:bg-white hover:shadow-md rounded-xl text-slate-400 hover:text-orange-600 transition-all tooltip" title="Mark Preparing">
                            <Clock size={20}/>
                          </button>
                          <button 
                            onClick={() => handleStatusUpdate(order._id, 'Out for Delivery')}
                            className="p-3 hover:bg-white hover:shadow-md rounded-xl text-slate-400 hover:text-blue-600 transition-all" title="Mark Out for Delivery">
                            <Truck size={20}/>
                          </button>
                          <button 
                            onClick={() => handleStatusUpdate(order._id, 'Delivered')}
                            className="p-3 hover:bg-white hover:shadow-md rounded-xl text-slate-400 hover:text-green-600 transition-all" title="Mark Delivered">
                            <CheckCircle size={20}/>
                          </button>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              ))
            ) : (
              <div className="py-24 text-center">
                <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                   <AlertCircle size={40} className="text-slate-200" />
                </div>
                <h3 className="text-2xl font-black text-slate-300 italic uppercase">No Orders Found!</h3>
                <p className="text-slate-400 font-bold mt-2">Unga kitchen-ku innum orders varala bro.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ManageOrders;