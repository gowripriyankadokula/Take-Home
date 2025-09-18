import React, { useState } from "react";
import productsData from "./data/products";
import "./Products.css";

const categories = ["Beauty", "Fragrances", "Furniture", "Groceries"];

const Products = () => {
  const { products } = productsData;
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState(null);

  let filteredProducts = products;
  if (category !== "All") {
    filteredProducts = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (sort === "LowToHigh") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sort === "HighToLow") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }

  if (selectedProduct) {
    const p = selectedProduct;
    return (
      <div className="container my-4">
        <div className="card shadow-lg border-0">
          <div className="row g-0">
            <div className="col-md-5">
              <img
                src={p.thumbnail || p.images[0]}
                alt={p.title}
                className="img-fluid rounded-start"
                style={{ height: "100%", objectFit: "cover" }}
              />
            </div>
            <div className="col-md-7">
              <div className="card-body">
                <h3>{p.title}</h3>
                <p className="text-muted">{p.description}</p>
                <h5 className="fw-bold text-success">₹ {p.price.toFixed(2)}</h5>
                <p>
                  Stock:{" "}
                  <span className={`badge ${p.stock <= 0 ? "bg-danger" : "bg-success"}`}>
                    {p.stock <= 0 ? "Out of Stock" : `In Stock: ${p.stock}`}
                  </span>
                </p>
                <p>
                  Rating:{" "}
                  <span className={`fw-bold text-${p.rating < 4 ? "danger" : "success"}`}>
                    {p.rating}
                  </span>
                </p>
                <button className="btn btn-outline-success me-2" onClick={() => setSelectedProduct(null)}>
                  Back
                </button>
                <button className="btn btn-success">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-4">
      {/* Filter & Sort */}
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <div className="nav nav-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`nav-link ${category === cat ? "active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div>
          <button className="btn btn-success me-2" onClick={() => setSort("LowToHigh")}>
            LowToHigh
          </button>
          <button className="btn btn-danger" onClick={() => setSort("HighToLow")}>
            HighToLow
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="row g-4">
        {filteredProducts.map((ele) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={ele.id}>
            <div className="card h-100 shadow-sm border-0 product-card" onClick={() => setSelectedProduct(ele)}>
              <img
                src={ele.images[0]}
                alt={ele.title}
                className="card-img-top"
              />
              <div className="card-body d-flex flex-column">
                <h6 className="card-title text-truncate">{ele.title}</h6>
                <p className="card-text">{ele.description.slice(0, 60)}...</p>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <p className="fw-bold mb-0">₹ {ele.price.toFixed(2)}</p>
                  <span className={`badge ${ele.stock <= 0 ? "bg-danger" : "bg-success"}`}>
                    {ele.stock <= 0 ? "Out of Stock" : "In Stock"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
