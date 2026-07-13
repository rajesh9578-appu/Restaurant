import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Components & Pages Import
import Navbar from './components/Navbar';
import Menu from './pages/Menu'; 
import Auth from './pages/Auth';
import AdminDashboard from './pages/AdminDashboard';
import ManageOrders from './pages/ManageOrders'; // 1. Puthiya page-a import pannியாச்சு
import Cart from './pages/Cart';
import TrackOrder from './pages/TrackOrder';

function App() {
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState(""); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error("User data error:", error);
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  if (loading) return null;

  return (
    <Router>
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: { borderRadius: '15px', background: '#333', color: '#fff', fontWeight: 'bold' }
        }} 
      />
      
      <Navbar 
        user={user} 
        setUser={setUser} 
        setSearchQuery={setSearchQuery} 
      />
      
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<Menu user={user} searchQuery={searchQuery} />} />
          <Route path="/menu" element={<Menu user={user} searchQuery={searchQuery} />} />
          
          <Route 
            path="/auth" 
            element={!user ? <Auth setUser={setUser} /> : <Navigate to="/" />} 
          />

          <Route 
            path="/cart" 
            element={user ? <Cart user={user} /> : <Navigate to="/auth" />} 
          />
          <Route 
            path="/track-order" 
            element={user ? <TrackOrder user={user} /> : <Navigate to="/auth" />} 
          />

          {/* Admin Dashboard Route */}
          <Route 
            path="/admin" 
            element={
              user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/" />
            } 
          />

          {/* 2. MANAGE ORDERS ROUTE (Admin-ku matum) */}
          {/* Inga path-a kavaninga: Navbar-la namma kudutha "/admin-orders" inga match aaganum */}
          <Route 
            path="/admin-orders" 
            element={
              user?.role === 'admin' ? <ManageOrders /> : <Navigate to="/" />
            } 
          />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;