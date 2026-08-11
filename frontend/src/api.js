"use strict";

export async function fetchProducts() {
  const res = await fetch("/api/products");
  if (!res.ok) throw new Error(`fetchProducts failed: ${res.status}`);
  const data = await res.json();
  return data.products;
}

export async function fetchQuote(quantity, unitPriceCents, isMember, hasCoupon, isBulkEligible) {
  const params = new URLSearchParams({
    quantity: String(quantity),
    unit_price_cents: String(unitPriceCents),
    is_member: isMember ? "1" : "0",
    has_coupon: hasCoupon ? "1" : "0",
    is_bulk_eligible: isBulkEligible ? "1" : "0",
  });
  const res = await fetch(`/api/quote?${params}`);
  if (!res.ok) throw new Error(`fetchQuote failed: ${res.status}`);
  return res.json();
}
