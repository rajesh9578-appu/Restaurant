import React, { useState } from 'react';
import axios from 'axios';
import { 
  Package, ChefHat, CheckCircle, Truck, Search, Loader2, 
  MapPin, ShoppingBag, Clock 
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const TrackOrder = () => {
  const [orderId, setOrderId] = useState('');
  const [orderDetails, setOrderDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleTrack = async () => {
    const trimmedId = orderId.trim();

    if (!trimmedId) {
      return toast.error("Please enter a valid Order ID!");
    }

    setLoading(true);
    try {
      // Backend URL must match your server port (Default: 5000)
      const res = await axios.get(`http://localhost:5000/api/orders/track/${trimmedId}`);

      setOrderDetails(res.data);
      toast.success("Order details found!");
    } catch (err) {
      console.error("Tracking Error:", err);
      setOrderDetails(null);
      // Pure English Error Message
      toast.error("Order not found. Please check the ID and try again.");
    } finally {
      setLoading(false);
    }
  };
  const statuses = [
    { name: 'Pending', icon: Package },
    { name: 'Preparing', icon: ChefHat },
    { name: 'Out for Delivery', icon: Truck },
    { name: 'Delivered', icon: CheckCircle }
  ];
  const currentStatusIndex = statuses.findIndex(s => s.name === orderDetails?.status);
  return (
    <div className="min-h-screen bg-[#fafbfc] py-12 px-4">
      <div className="max-w-3xl mx-auto">
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 mb-8 text-center">
          <h2 className="text-3xl font-black italic mb-2 uppercase tracking-tighter">
            Track Your <span className="text-orange-600">Order</span> 🚚
          </h2>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-8">
            Enter your order ID for real-time updates
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Paste your 24-character Order ID here..." 
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-orange-500 focus:bg-white outline-none font-bold transition-all"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
              />
            </div>
            <button 
              onClick={handleTrack}
              disabled={loading}
              className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black hover:bg-orange-600 transition-all shadow-lg shadow-slate-200 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : "TRACK NOW"}
            </button>
          </div>
        </div>
        {orderDetails ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
                        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-10">
                {statuses.map((s, index) => {
                  const Icon = s.icon;
                  const isCompleted = index <= currentStatusIndex;
                  const isCurrent = index === currentStatusIndex;
                  return (
                    <div key={s.name} className="flex flex-col items-center relative flex-1">
                      {/* Connector Line */}
                      {index !== 0 && (
                        <div className={`absolute right-1/2 top-6 w-full h-1 -translate-y-1/2 z-0 ${index <= currentStatusIndex ? 'bg-orange-500' : 'bg-slate-100'}`} />
                      )}
                      
                      <div className={`relative z-10 p-3 rounded-2xl transition-all duration-500 ${isCompleted ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'bg-slate-50 text-slate-300'}`}>
                        <Icon size={24} />
                      </div>
                      <p className={`mt-3 text-[10px] font-black uppercase tracking-tighter ${isCurrent ? 'text-orange-600' : 'text-slate-400'}`}>
                        {s.name}
                      </p>
                    </div>
                  );
                })}
              </div>
              <div className="bg-slate-50 rounded-3xl p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-white p-3 rounded-2xl shadow-sm">
                    <Clock className="text-orange-500" size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expected Arrival</p>
                    <p className="font-black italic text-slate-800">Soon (20-30 mins)</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</p>
                  <p className="font-black italic text-orange-600 uppercase">{orderDetails.status}</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                <h4 className="font-black italic uppercase mb-6 flex items-center gap-2 tracking-tighter">
                  <ShoppingBag size={20} className="text-orange-500" /> My Order
                </h4>
                <div className="space-y-4">
                  {orderDetails.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <div className="flex items-center gap-3">
                        <span className="bg-white w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black text-orange-600 shadow-sm">{item.quantity}x</span>
                        <span className="font-bold text-slate-700">{item.name}</span>
                      </div>
                      <span className="font-black text-slate-900">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-dashed border-slate-200 flex justify-between items-center">
                  <span className="font-black text-slate-400 uppercase text-xs tracking-widest">Total Bill</span>
                  <span className="text-2xl font-black text-slate-900 italic">₹{orderDetails.totalAmount}</span>
                </div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                <h4 className="font-black italic uppercase mb-6 flex items-center gap-2 tracking-tighter">
                  <MapPin size={20} className="text-orange-500" /> Delivery To
                </h4>
                <div className="space-y-4">
                   <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer</p>
                      <p className="font-bold text-slate-800">{orderDetails.userName}</p>
                   </div>
                   <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Reference ID</p>
                      <p className="font-mono text-[10px] text-slate-500 break-all">{orderDetails._id}</p>
                   </div>
                   <div className="pt-4 border-t border-slate-50">
                      <p className="text-xs font-bold text-slate-400">
                        Need help? Contact <span className="text-orange-600 underline">support@delishgo.com</span>
                      </p>
                   </div>
                </div>
              </div>
            </div>

          </div>
        ) : (
          !loading && (
            <div className="text-center py-20 bg-white rounded-[2.5rem] border border-dashed border-slate-200">
              <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <Package className="text-slate-200" size={48} />
              </div>
              <h3 className="text-xl font-black italic text-slate-300 uppercase">Awaiting Order ID</h3>
              <p className="text-slate-400 font-bold text-xs mt-2 uppercase tracking-widest">Details will appear here once tracked</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};
export default TrackOrder;