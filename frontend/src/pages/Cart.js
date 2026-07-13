import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight, Copy, Check } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Cart = ({ user }) => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [paymentDone, setPaymentDone] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState("");
  const [copied, setCopied] = useState(false);

  // 1. Fetch Items
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(savedCart);
  }, []);

  // 2. Quantity Logic
  const updateQty = (id, delta) => {
    const updatedCart = cartItems.map(item => {
      if (item._id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    });
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  // 3. Remove Item
  const removeItem = (id) => {
    const updatedCart = cartItems.filter(item => item._id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    toast.success("Item removed!");
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // 4. Payment Handler
  const handlePay = async () => {
    if (cartItems.length === 0) return toast.error("Your cart is empty!");
    if (!user) {
      toast.error("Please login!");
      return navigate('/auth');
    }

    const loadingToast = toast.loading("Processing your order...");

    try {
      const orderData = {
        userId: user._id,
        userName: user.name,
        userEmail: user.email,
        items: cartItems,
        totalAmount: subtotal,
      };

      const response = await axios.post('http://127.0.0.1:5000/api/orders/create', orderData);
      toast.dismiss(loadingToast);
      
      // Backend response handling logic
      const data = response.data;
      const orderId = data.order?._id || data._id;

      if (orderId) {
        setPlacedOrderId(orderId);
        setPaymentDone(true); // Indha line dhaan success screen-a kaatum
        localStorage.removeItem('cart');
        setCartItems([]);
        toast.success("Order placed successfully!");
      }
    } catch (err) {
      toast.dismiss(loadingToast);
      toast.error("Failed to place order. Try again!");
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(placedOrderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // --- UI: SUCCESS SCREEN ---
  if (paymentDone) {
    return (
      <div className="h-[85vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 text-4xl animate-bounce">✓</div>
        <h2 className="text-4xl font-black italic uppercase text-slate-900">Order Successful!</h2>
        <div className="mt-8 bg-slate-50 border-2 border-dashed border-slate-200 p-6 rounded-[2rem] w-full max-w-sm">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-2">Order Tracking ID</p>
          <div className="flex items-center justify-center gap-3">
            <code className="text-lg font-black text-orange-600">{placedOrderId}</code>
            <button onClick={copyToClipboard}>{copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}</button>
          </div>
        </div>
        <button onClick={() => navigate('/')} className="mt-10 bg-slate-900 text-white px-8 py-5 rounded-[2rem] font-black uppercase tracking-widest text-xs">Back to Home</button>
      </div>
    );
  }

  // --- UI: EMPTY CART ---
  if (cartItems.length === 0) {
    return <div className="h-[70vh] flex flex-col items-center justify-center font-black text-slate-300">YOUR CART IS EMPTY</div>;
  }

  // --- UI: MAIN CART ---
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-4xl font-black italic tracking-tighter uppercase mb-10">Your <span className="text-orange-600">Cart</span></h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map((item) => (
            <div key={item._id} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center gap-6">
              <img src={item.image} className="w-24 h-24 rounded-3xl object-cover" alt={item.name} />
              <div className="flex-1">
                <h3 className="text-xl font-black uppercase">{item.name}</h3>
                <p className="text-orange-500 font-bold text-[10px] uppercase">{item.restaurant}</p>
                <p className="text-xl font-black mt-2">₹{item.price}</p>
              </div>
              <div className="flex items-center bg-slate-50 rounded-2xl p-1">
                <button onClick={() => updateQty(item._id, -1)} className="p-3"><Minus size={16} /></button>
                <span className="px-4 font-black">{item.quantity}</span>
                <button onClick={() => updateQty(item._id, 1)} className="p-3"><Plus size={16} /></button>
              </div>
              <button onClick={() => removeItem(item._id)} className="text-slate-400 hover:text-red-500"><Trash2 size={22} /></button>
            </div>
          ))}
        </div>
        <div className="bg-white p-10 rounded-[3rem] shadow-2xl h-fit">
          <h3 className="text-2xl font-black mb-8 italic uppercase border-b pb-4">Summary</h3>
          <div className="flex justify-between font-black mb-10"><span>Total Payable</span><span className="text-4xl">₹{subtotal}</span></div>
          <button onClick={handlePay} className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black hover:bg-orange-600 uppercase tracking-[0.2em] text-xs">
            Checkout & Pay
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;