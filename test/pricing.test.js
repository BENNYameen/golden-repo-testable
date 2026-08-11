"use strict";

const { expect } = require("chai");
const { calculateOrderTotal, classifyOrderSize } = require("../src/services/pricing");

describe("calculateOrderTotal", () => {
  it("charges full price with no discount", () => {
    expect(calculateOrderTotal(2, 500, false, false, false)).to.equal(1000);
  });

  it("applies member discount", () => {
    expect(calculateOrderTotal(2, 500, true, false, false)).to.equal(900);
  });

  it("stacks member and coupon discounts", () => {
    expect(calculateOrderTotal(2, 500, true, true, false)).to.equal(750);
  });

  it("applies bulk discount alongside membership", () => {
    expect(calculateOrderTotal(10, 500, true, false, true)).to.equal(4250);
  });

  it("rejects non-positive quantity", () => {
    expect(() => calculateOrderTotal(0, 500, false, false, false)).to.throw();
  });
});

// Deliberately partial: "invalid" and "wholesale" tiers are never exercised,
// and coupon-only / sub-threshold-bulk paths in calculateOrderTotal are
// never tested — real coverage gaps for nyc/coverage to report.
describe("classifyOrderSize", () => {
  it("classifies small orders", () => {
    expect(classifyOrderSize(2)).to.equal("small");
  });

  it("classifies medium orders", () => {
    expect(classifyOrderSize(7)).to.equal("medium");
  });

  it("classifies bulk orders", () => {
    expect(classifyOrderSize(50)).to.equal("bulk");
  });
});
