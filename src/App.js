
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import './App.css';


import Home from "./components/Home";

import AddProduct from "./components/AddProduct";
import AddProductE from "./components/AddProductE";
import ProductsPage from "./components/ProductsPage";
import ProductDetails from "./components/ProductDetails";
import CartPage from "./components/CartPage";
import AdminDashboard from "./components/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import MeetingPage from "./components/MeetingPage";
import AdminRoute from "./components/AdminRoute";
// import Products from "./pages/Products";
// import About from "./pages/About";
// import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Header />


      <Routes>
        <Route path="/*" element={<Home />} />
        <Route path="/AddproductHI" element={<AddProduct/>} />
                <Route path="/AddproductE" element={<AddProductE/>} />
                 {/* ALL PRODUCTS (no category selected) */}
        <Route path="/products" element={<ProductsPage />} />

<Route

  path="/cart"

  element={

    <ProtectedRoute>

      <CartPage />

    </ProtectedRoute>
  }
/>
<Route
  path="/meetings"
  element={
        <AdminRoute>

      <MeetingPage />
          </AdminRoute>

  }
/>
<Route

  path="/admin"

  element={

    <AdminRoute>

      <AdminDashboard />

    </AdminRoute>
  }
/>
        {/* CATEGORY PAGE (IMPORTANT ONE) */}
        <Route path="/products/:category" element={<ProductsPage />} />
        <Route
  path="/products/details/:id"
  element={<ProductDetails />}
/>

      </Routes>
        <Footer />

    </BrowserRouter>
  );
}

export default App;