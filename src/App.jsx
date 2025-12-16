import React, { useState } from "react";
import "./App.css";
import logo from "./assets/logo.svg";
import shoe1 from "./assets/shoe1.png";
import shoe2 from "./assets/shoe2.png";
import shoe3 from "./assets/shoe3.png";

const App = () => {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    { id: 1, name: 'Classic Gold', price: 199.99, image: shoe1, category: 'Formal', description: 'Timeless elegance with gold accents, perfect for formal occasions.' },
    { id: 2, name: 'Modern Elegance', price: 249.99, image: shoe2, category: 'Casual', description: 'Sleek design meets comfort, ideal for everyday luxury.' },
    { id: 3, name: 'Sport Luxe', price: 179.99, image: shoe3, category: 'Sports', description: 'Performance meets style in these versatile athletic shoes.' }
  ];

  const categories = ['All', 'Formal', 'Casual', 'Sports'];

  const handleSignIn = () => {
    window.open('/login.html', '_blank');
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart!`);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedCategory === 'All' || product.category === selectedCategory)
  );

  const openModal = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="navbar-left">
          <img src={logo} alt="Logo" className="logo" />
          <h2 className="brand">
            Gold <span>Step</span>
          </h2>
        </div>
        <ul className="navbar-links">
          <li>Home</li>
          <li>Shop</li>
          <li>Collection</li>
          <li>Contact</li>
        </ul>
        <button className="signin-btn">Sign In</button>
      </nav>
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Step into Luxury</h1>
          <p className="hero-subtitle">Discover the perfect pair that floats with style and elegance.</p>
          <button className="cta-btn">Shop Now</button>
        </div>
        <div className="floating-shoes">
          <img src={shoe1} alt="Floating Shoe 1" className="floating-shoe shoe1" />
          <img src={shoe2} alt="Floating Shoe 2" className="floating-shoe shoe2" />
          <img src={shoe3} alt="Floating Shoe 3" className="floating-shoe shoe3" />
        </div>
      </div>
      <div className="gallery-section">
        <h2 className="gallery-title">Our Collection</h2>
        <div className="filters">
          <div className="category-filter">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <div className="gallery-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="gallery-item" onClick={() => openModal(product)}>
              <img src={product.image} alt={product.name} className="gallery-img" />
              <h3>{product.name}</h3>
              <p>${product.price}</p>
              <button className="add-to-cart-btn" onClick={(e) => { e.stopPropagation(); addToCart(product); }}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
      {showModal && selectedProduct && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-btn" onClick={closeModal}>&times;</span>
            <img src={selectedProduct.image} alt={selectedProduct.name} className="modal-img" />
            <h2>{selectedProduct.name}</h2>
            <p className="modal-description">{selectedProduct.description}</p>
            <p className="modal-price">${selectedProduct.price}</p>
            <button className="add-to-cart-btn" onClick={() => addToCart(selectedProduct)}>Add to Cart</button>
          </div>
        </div>
      )}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <img src={logo} alt="Logo" className="footer-logo" />
            <h3>Gold Step</h3>
          </div>
          <div className="footer-links">
           
          </div>
          <div className="footer-social">
            <p>Follow Us</p>
            <div className="social-icons">
              <span>Facebook</span>
              <span>Instagram</span>
              <span>Twitter</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Gold Step. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
export default App;
    