import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';

// Layout wrapper to conditionally hide Nav/Footer on Admin pages if desired
// Here we keep them for simplicity, or modify specifically for admin layout
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  
  // Dashboard handles its own nav, Login page should be clean
  const showPublicNav = !isAdmin;
  const showFooter = !isAdmin;

  return (
    <>
      {showPublicNav && <Navbar />}
      <main className="flex-grow">{children}</main>
      {showFooter && <Footer />}
    </>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          
          {/* Admin Routes */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<Dashboard />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;