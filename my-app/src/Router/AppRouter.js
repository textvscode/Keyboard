import React, {useState} from "react";
import { BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";
import Home from '../Companents/Home';
import Contact from '../Companents/Contact';
import ProductList from '../Companents/ProductList';
import Cart from '../Companents/Cart';

const AppRouter = () => {
  const [cart , setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  function toggleCart() {
    setIsCartOpen(!isCartOpen);
  }

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  }

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((product) => product.id !== productId));
  };

  return (
    <Router>
    <nav>
        <Link to="/">Home</Link>
        <Link to="/List">Product List</Link>
        <Link to="/contact">Contact</Link>
        <button onClick={toggleCart} className="Link-cart">Cart ({cart.length})</button>
    </nav>
    {isCartOpen && <Cart toggleCart={toggleCart} removeFromCart={removeFromCart} cart={cart} />}
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/List" element={<ProductList addToCart={addToCart} />} />
            <Route path="/contact" element={<Contact/>} />
        </Routes>
    </Router>
  );
}

export default AppRouter;