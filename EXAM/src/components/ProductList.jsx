import React, { useState } from "react";
import "./ProductPopup.css";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: "$800",
    shortDesc: "Lightweight and powerful",
    fullDesc: "This laptop comes with 16GB RAM, 512GB SSD, and an Intel i7 processor.",
    image: "https://via.placeholder.com/200x150"
  },
  {
    id: 2,
    name: "Headphones",
    price: "$150",
    shortDesc: "Noise Cancelling",
    fullDesc: "Wireless over-ear headphones with crystal clear sound and deep bass.",
    image: "https://via.placeholder.com/200x150"
  },
  {
    id: 3,
    name: "Smartwatch",
    price: "$120",
    shortDesc: "Fitness and Style",
    fullDesc: "Tracks steps, heart rate, and notifications with a long-lasting battery.",
    image: "https://via.placeholder.com/200x150"
  }
];

function ProductList() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const openPopup = (product) => setSelectedProduct(product);
  const closePopup = () => setSelectedProduct(null);

  return (
    <div className="product-list">
      <h2>KL University Online Store</h2>
      <div className="product-grid">
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => openPopup(product)}
          >
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <p>{product.shortDesc}</p>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="popup-overlay">
          <div className="popup-content">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="popup-image"
            />
            <h2>{selectedProduct.name}</h2>
            <p><strong>Price:</strong> {selectedProduct.price}</p>
            <p>{selectedProduct.fullDesc}</p>
            <button className="close-btn" onClick={closePopup}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductList;