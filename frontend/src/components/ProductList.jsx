import React, { useEffect, useState } from "react";
import { fetchProducts } from "../api.js";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p role="alert">{error}</p>;

  return (
    <ul aria-label="product-list">
      {products.map((p) => (
        <li key={p.id}>
          {p.name} — ${(p.price_cents / 100).toFixed(2)}
        </li>
      ))}
    </ul>
  );
}
