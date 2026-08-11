"use strict";

const MEMBER_DISCOUNT_PCT = 10;
const COUPON_DISCOUNT_PCT = 15;
const BULK_THRESHOLD = 10;
const BULK_DISCOUNT_PCT = 5;

/**
 * Compute an order total in cents.
 *
 * Four independent boolean-ish inputs combine into the discount decision
 * (member status, coupon presence, bulk eligibility, and the bulk
 * quantity threshold itself) — a genuine mutation-testing / branch-
 * coverage target, not a contrived one.
 */
function calculateOrderTotal(quantity, unitPriceCents, isMember, hasCoupon, isBulkEligible) {
  if (quantity <= 0) {
    throw new Error(`quantity must be positive, got ${quantity}`);
  }
  if (unitPriceCents < 0) {
    throw new Error(`unitPriceCents must be non-negative, got ${unitPriceCents}`);
  }

  const subtotal = quantity * unitPriceCents;

  let discountPct = 0;
  if (isMember && hasCoupon) {
    discountPct = MEMBER_DISCOUNT_PCT + COUPON_DISCOUNT_PCT;
  } else if (isMember) {
    discountPct = MEMBER_DISCOUNT_PCT;
  } else if (hasCoupon) {
    discountPct = COUPON_DISCOUNT_PCT;
  }

  if (isBulkEligible && quantity >= BULK_THRESHOLD) {
    discountPct += BULK_DISCOUNT_PCT;
  }

  const discount = Math.floor((subtotal * discountPct) / 100);
  return subtotal - discount;
}

/** Cyclomatic-complexity target: 5 real order-size tiers. */
function classifyOrderSize(quantity) {
  if (quantity <= 0) {
    return "invalid";
  } else if (quantity < 5) {
    return "small";
  } else if (quantity < BULK_THRESHOLD) {
    return "medium";
  } else if (quantity < 100) {
    return "bulk";
  } else {
    return "wholesale";
  }
}

module.exports = { calculateOrderTotal, classifyOrderSize, BULK_THRESHOLD };
