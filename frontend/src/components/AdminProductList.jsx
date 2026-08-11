import React, { useEffect, useState } from "react";
import { fetchProducts } from "../api.js";

// NOTE: duplicates ProductList's fetch-and-render logic almost verbatim —
// a real-world copy-paste (admin view built by cloning the storefront
// view) that jscpd is meant to catch, not a synthetic one.
export default function AdminProductList() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p role="alert">{error}</p>;

  return (
    <table aria-label="admin-product-list">
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td>{p.name}</td>
            <td>${(p.price_cents / 100).toFixed(2)}</td>
            <td>{p.in_stock ? "In stock" : "Out of stock"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
