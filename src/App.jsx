import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';
import { useState } from 'react';

const AppContent = () => {
  const { theme } = useTheme();
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="app">
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <main className="main-content">
        <ProductList />
      </main>
      {isCartOpen && <ShoppingCart onClose={() => setIsCartOpen(false)} />}
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </Provider>
  );
}

export default App;
