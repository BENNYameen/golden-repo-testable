"use strict";

function productsToCsv(products) {
  const rows = [["id", "name", "price_cents", "in_stock"]];
  for (const p of products) {
    rows.push([p.id, p.name, p.price_cents, p.in_stock]);
  }
  return rows.map((r) => r.join(",")).join("\n");
}

module.exports = { productsToCsv };
