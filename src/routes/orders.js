"use strict";

const express = require("express");
const { calculateOrderTotal, classifyOrderSize } = require("../services/pricing");

const router = express.Router();

const PRODUCTS = [
  { id: 1, name: "Widget", price_cents: 500, in_stock: true },
  { id: 2, name: "Gadget", price_cents: 1500, in_stock: true },
];

router.get("/products", (req, res) => {
  res.json({ products: PRODUCTS });
});

// NOTE: duplicates services/exports.js::productsToCsv almost verbatim — a
// real-world copy-paste jscpd is meant to catch, not a synthetic one.
router.get("/products/export", (req, res) => {
  const rows = [["id", "name", "price_cents", "in_stock"]];
  for (const p of PRODUCTS) {
    rows.push([p.id, p.name, p.price_cents, p.in_stock]);
  }
  const csv = rows.map((r) => r.join(",")).join("\n");
  res.set("Content-Type", "text/csv");
  res.send(csv);
});

router.get("/quote", (req, res) => {
  const quantity = parseInt(req.query.quantity || "1", 10);
  const unitPriceCents = parseInt(req.query.unit_price_cents || "0", 10);
  const isMember = req.query.is_member === "1";
  const hasCoupon = req.query.has_coupon === "1";
  const isBulkEligible = req.query.is_bulk_eligible === "1";

  const total = calculateOrderTotal(quantity, unitPriceCents, isMember, hasCoupon, isBulkEligible);
  res.json({ total_cents: total, size_tier: classifyOrderSize(quantity) });
});

module.exports = router;
