import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { LanguageProvider } from './context/LanguageContext';
import { ProductProvider } from './context/ProductContext';
import { WishlistProvider } from './context/WishlistContext';
import { AddressProvider } from './context/AddressContext';
import { NotificationProvider } from './context/NotificationContext';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import Login from './pages/Login';
import CustomerDashboard from './pages/CustomerDashboard';
import Register from './pages/Register';
import Marketplace from './pages/Marketplace';
import ProductDetails from './components/product/ProductDetails';
import FarmerDashboard from './pages/FarmerDashboard';
import PageNotFound from './components/common/PageNotFound';

function DashboardPlaceholder({ title }) {
  return (
    <section style={{ padding: '2rem 0' }}>
      <h1>{title}</h1>
      <p>Dashboard placeholder. This will be built in the next step.</p>
    </section>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <ProductProvider>
          <CartProvider>
            <WishlistProvider>
              <AddressProvider>
                <NotificationProvider>
                  <BrowserRouter>
                    <Routes>
                      <Route element={<MainLayout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/marketplace" element={<Marketplace />} />
                        <Route path="/product/:id" element={<ProductDetails />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/customer-dashboard/*" element={<CustomerDashboard />} />
                        <Route path="/bulk-dashboard" element={<DashboardPlaceholder title="Bulk Buyer Dashboard" />} />
                        <Route path="*" element={<PageNotFound />} />
                      </Route>
                      <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
                    </Routes>
                  </BrowserRouter>
                </NotificationProvider>
              </AddressProvider>
            </WishlistProvider>
          </CartProvider>
        </ProductProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;