import React, { useState, useEffect } from "react";
import axios from "axios"; 
import "./Consumer.css";

const Consumer = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ Fetch data from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/herbs");
        setProducts(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching herbs:", err);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // ✅ Filter herbs by name
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="consumer-description">Loading herbs...</p>;

  return (
    <div className="consumer-container">
      
      <button className="consumer-back-btn">⬅ Back</button>

      <h1 className="consumer-title">Find Your Herbs🌿</h1>
      <p className="consumer-description">
        Browse fresh herbs directly from farmers. Verify authenticity and enjoy transparent tracking...
      </p>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search here..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="consumer-search"
      />

      {/* Product List */}
      {filteredProducts.length > 0 ? (
        <div className="consumer-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="consumer-product-card">
              <h2 className="consumer-product-title">{product.name}</h2>
              <p className="consumer-product-origin">Origin: {product.origin}</p>

              {/* ✅ Show image */}
              <img 
                src={product.image} 
                alt={product.name} 
                className="consumer-product-image" 
              /><br />

              <button className="consumer-product-track">Track</button>
            </div>
          ))}
        </div>
      ) : (
        <p className="consumer-no-products">
          No herbs found for "{search}"
        </p>
      )}
    </div>
  );
};

export default Consumer;
