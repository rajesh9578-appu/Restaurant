import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  User, 
  LogOut, 
  LayoutDashboard, 
  Utensils, 
  ClipboardList,
  Home,
  Search,
  ShoppingCart,
  Truck // Track order-ku puthiya icon
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const Navbar = ({ user, setUser, setSearchQuery, cartCount = 0 }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    toast.success("Logged out successfully! 👋");
    navigate('/auth');
  };

  const activeStyle = "flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-600 text-white font-black transition-all shadow-lg shadow-orange-100 scale-105 text-sm";
  const idleStyle = "flex items-center gap-2 px-4 py-2 rounded-xl text-slate-500 hover:bg-slate-50 font-bold transition-all text-sm hover:text-orange-600";

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* 1. LOGO SECTION */}
          <NavLink to="/" className="flex items-center gap-2 shrink-0">
            <div className="bg-orange-600 p-2 rounded-xl rotate-3 shadow-md">
              <Utensils className="text-white" size={20} />
            </div>
            <span className="text-xl font-black tracking-tighter text-gray-900 italic">
              Delish<span className="text-orange-600">GO</span>
            </span>
          </NavLink>

          {/* 2. SEARCH BAR */}
          <div className="hidden lg:flex items-center bg-slate-100 px-4 py-2 rounded-2xl w-1/4 border border-transparent focus-within:border-orange-300 focus-within:bg-white transition-all">
            <Search size={18} className="text-slate-400" />
            <input 
              type="text" 
              placeholder="Search dishes..." 
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none px-3 w-full text-sm font-semibold text-slate-700"
            />
          </div>

          {/* 3. NAVIGATION LINKS */}
          <div className="hidden md:flex items-center gap-2">
            <NavLink to="/" className={({ isActive }) => isActive ? activeStyle : idleStyle} end>
              <Home size={18} /> Home
            </NavLink>

            {user?.role === 'admin' ? (
              <>
                <NavLink to="/admin" className={({ isActive }) => isActive ? activeStyle : idleStyle}>
                  <LayoutDashboard size={18} /> Admin
                </NavLink>
                <NavLink to="/admin-orders" className={({ isActive }) => isActive ? activeStyle : idleStyle}>
                  <ClipboardList size={18} /> Orders
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/menu" className={({ isActive }) => isActive ? activeStyle : idleStyle}>
                  <Utensils size={18} /> Menu
                </NavLink>

                {/* TRACK ORDER BUTTON (User login panni irundha mattum kaattum) */}
                {user && (
                  <NavLink to="/track-order" className={({ isActive }) => isActive ? activeStyle : idleStyle}>
                    <Truck size={18} /> Track
                  </NavLink>
                )}
                
                {/* CART ICON */}
                <div 
                  onClick={() => user ? navigate('/cart') : navigate('/auth')} 
                  className="relative group p-2 cursor-pointer ml-2"
                >
                  <div className="p-2 bg-slate-50 rounded-xl group-hover:bg-orange-50 transition-all border border-transparent group-hover:border-orange-100">
                    <ShoppingCart size={22} className="text-slate-600 group-hover:text-orange-600" />
                  </div>
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                      {cartCount}
                    </span>
                  )}
                </div>
              </>
            )}
          </div>

          {/* 4. PROFILE / LOGOUT */}
          <div className="flex items-center gap-3 border-l border-slate-100 pl-4 ml-2">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col items-end text-right">
                  <span className="text-sm font-black text-gray-900 leading-none">{user.name}</span>
                  <span className="text-[9px] font-bold text-orange-500 uppercase tracking-widest mt-1 italic">{user.role}</span>
                </div>

                <div 
                  className="h-10 w-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 border border-orange-200 shadow-sm cursor-pointer hover:bg-orange-200 transition-all"
                  onClick={() => navigate('/profile')}
                >
                  <User size={20} />
                </div>

                <button 
                  onClick={handleLogout} 
                  className="p-2 text-slate-300 hover:text-red-500 transition-all bg-slate-50 rounded-lg hover:bg-red-50"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <NavLink 
                to="/auth" 
                className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-black hover:bg-orange-600 transition-all text-xs uppercase tracking-widest shadow-lg shadow-gray-200"
              >
                Login
              </NavLink>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;