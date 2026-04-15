import React from 'react';
import './index.css';
import { BrowserRouter, Routes, useLocation } from 'react-router-dom';
import Header from './components/common/Header.jsx';
import Footer from './components/common/Footer.jsx';

// Routes
import AdminRoutes from './routes/Admin.jsx';
import SellerRoutes from './routes/Seller.jsx';
import DeliverRoutes from './routes/Deliver.jsx';
import CustomerRoutes from './routes/Customer.jsx';
import PublicRoutes from './routes/Public.jsx';

function AppContent() {
  const location = useLocation();
  const hideHeaderFooter = ['/login', '/register', '/admin-dashboard', '/store-dashboard', '/deliver-dashboard', '/cart', '/view-product', '/checkout', '/payment', '/success', '/store'].some(path => location.pathname.startsWith(path));

  return (
    <div className="App">
      {!hideHeaderFooter && <Header />}
      <main>
        <Routes>
          {AdminRoutes()}
          {SellerRoutes()}
          {DeliverRoutes()}
          {CustomerRoutes()}
          {PublicRoutes()}
        </Routes>
      </main>
      {!hideHeaderFooter && <Footer />}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;

