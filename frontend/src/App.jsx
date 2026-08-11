import React, { useState } from "react";
import ProductList from "./components/ProductList.jsx";
import { calculateOrderTotal, classifyOrderSize } from "./pricing.js";

export default function App() {
  const [quantity, setQuantity] = useState(1);
  const total = calculateOrderTotal(quantity, 500, false, false, false);

  return (
    <div>
      <h1>Storefront</h1>
      <ProductList />
      <label>
        Quantity:
        <input
          type="number"
          value={quantity}
          min={1}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
      </label>
      <p>
        Estimated total: ${(total / 100).toFixed(2)} ({classifyOrderSize(quantity)})
      </p>
    </div>
  );
}
