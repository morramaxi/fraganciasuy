import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavbarComponent from "./navbar/NavbarComponent";
import ItemListContainer from "./itemListContainer/ItemListContainer";
import Home from "./home/Home";
import ItemDetailContainer from "./itemDetailContainer/ItemDetailContainer";
import Footer from "./footer/Footer";
import CartProvider from "./context/CartContext";
import CartContainer from "./cart/CartContainer";
import PageNotFound from "./error/PageNotFound";
import Checkout from "./checkout/Checkout";
function App() {
  return (
    <Router>
      <CartProvider>
        <NavbarComponent />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/producto/:id" element={<ItemDetailContainer />} />
          <Route path="/category/:type" element={<ItemListContainer />} />
          <Route path="/cart" element={<CartContainer />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
        <Footer />
      </CartProvider>
    </Router>
  );
}

export default App;
