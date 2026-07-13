import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Mail, Lock, User, ArrowRight, Utensils } from 'lucide-react';

const Auth = ({ setUser }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const endpoint = isLogin ? 'login' : 'register';

    try {
      // Backend-ku request anupura line
      const res = await axios.post(`http://127.0.0.1:5000/api/auth/${endpoint}`, formData);
      
      if (isLogin) {
        const userData = res.data; // Backend-la irunthu varum role, name, etc.
        
        // LocalStorage-la store panniduvom
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        toast.success("Welcome back! 🍔");

        // Role Based Redirect (Admin -> Admin Dashboard, Customer -> Home)
        setTimeout(() => {
          if (userData.role === 'admin') {
            navigate('/admin'); 
          } else {
            navigate('/');
          }
        }, 800);
      } else {
        toast.success("Account created! Please login. 🍕");
        setIsLogin(true); // Sign up aana udane login page-ku thiruppiduvom
      }

    } catch (err) {
      console.error("Auth Error:", err);
      const errMsg = err.response?.data?.message || "Check your backend connection! ❌";
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center bg-[#fafafa] p-6">
      <div className="max-w-4xl w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
        
        {/* LEFT: Branding Section */}
        <div className="md:w-1/2 bg-orange-600 p-12 text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-white p-2 rounded-xl text-orange-600"><Utensils size={24} /></div>
              <span className="text-2xl font-black tracking-tighter">DelishGO</span>
            </div>
            <h1 className="text-4xl font-extrabold mb-4 leading-tight">
              {isLogin ? "Welcome Back!" : "Start Your Foodie Journey!"}
            </h1>
            <p className="text-orange-100 font-medium">Fresh meals delivered from the best kitchens directly to your door.</p>
          </div>
        </div>

        {/* RIGHT: Login/Register Form */}
        <div className="md:w-1/2 p-8 md:p-14">
          <h2 className="text-3xl font-black text-gray-900 mb-8">
            {isLogin ? "Sign In" : "Create Account"}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input type="text" placeholder="Full Name" required className="w-full bg-gray-50 border p-4 pl-12 rounded-2xl outline-none" onChange={(e) => setFormData({...formData, name: e.target.value})} />
              </div>
            )}
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="email" placeholder="Email Address" required className="w-full bg-gray-50 border p-4 pl-12 rounded-2xl outline-none" onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="password" placeholder="Password" required className="w-full bg-gray-50 border p-4 pl-12 rounded-2xl outline-none" onChange={(e) => setFormData({...formData, password: e.target.value})} />
            </div>
            <button type="submit" disabled={loading} className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-orange-600 flex items-center justify-center gap-2 transition-all">
              {loading ? "Processing..." : isLogin ? "Sign In" : "Sign Up"} {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <button onClick={() => setIsLogin(!isLogin)} className="w-full mt-6 text-orange-600 font-bold hover:underline">
            {isLogin ? "Don't have an account? Register" : "Already a member? Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;