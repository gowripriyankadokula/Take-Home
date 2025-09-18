import React, { useState } from 'react';
import productsData from '../data/products';

const ProductDetails = () => {
  const { products } = productsData;
  
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Handle product selection
  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
  };

  // Handle back to product list
  const handleBack = () => {
    setSelectedProduct(null);
  };

  // If a product is selected, show its details
  if (selectedProduct) {
    const { thumbnail, title, description, price, rating, stock } = selectedProduct;

    return (
      <div className="container my-4">
        <div className="card shadow-lg border-0">
          <div className="row g-0">
            <div className="col-md-5">
              <img
                src={thumbnail}
                className="img-fluid rounded-start"
                alt={title}
                style={{ height: "100%", objectFit: "cover" }}
              />
            </div>
            <div className="col-md-7">
              <div className="card-body">
                <h3 className="card-title mb-3">{title}</h3>
                <p className="card-text text-muted">{description}</p>
                <h5 className="fw-bold text-success">₹ {price.toFixed(2)}</h5>
                <p className="mb-2">
                  <span className={`badge ${stock <= 0 ? "bg-danger" : "bg-success"}`}>
                    {stock <= 0 ? "Out of Stock" : `In Stock: ${stock}`}
                  </span>
                </p>
                <p>
                  Rating:{" "}
                  <span className={`fw-bold text-${rating < 4 ? "danger" : "success"}`}>
                    {rating}
                  </span>
                </p>
                <div className="mt-4">
                  <button className='btn btn-outline-success me-2' onClick={handleBack}>
                    Back to Products
                  </button>
                  <button className='btn btn-success'>Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If no product is selected, show product list
  return (
    <div className="container my-4">
      <h2>Products</h2>
      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-md-4 mb-3">
            <div className="card h-100 shadow-sm" onClick={() => handleSelectProduct(product)} style={{ cursor: "pointer" }}>
              <img
                src={product.thumbnail}
                className="card-img-top"
                alt={product.title}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text text-success fw-bold">₹ {product.price.toFixed(2)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductDetails;
