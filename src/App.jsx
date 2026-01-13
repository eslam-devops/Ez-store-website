import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";


export default function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };
  
  return (
    <>
      <Navbar setPage={setPage} cartCount={cart.length} />
      {page === "home" && <Home addToCart={addToCart} />}
     {page === "cart" && <Cart cart={cart} removeFromCart={removeFromCart} />}
      {page === "checkout" && <Checkout />}
      <Footer />
    </>
  );
}