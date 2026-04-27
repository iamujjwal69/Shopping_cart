import React from 'react';
import { useSelector } from 'react-redux';
import { useTheme } from '../context/ThemeContext';
import { ShoppingCart, Moon, Sun } from 'lucide-react';

const Navbar = ({ onCartClick }) => {
  const { theme, toggleTheme } = useTheme();
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>TechStore</h1>
      </div>
      <div className="navbar-actions">
        <button onClick={toggleTheme} className="theme-toggle">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        <button onClick={onCartClick} className="cart-button">
          <ShoppingCart size={20} />
          {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
