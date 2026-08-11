"use strict";

const { expect } = require("chai");
const request = require("supertest");
const app = require("../src/app");

describe("GET /api/products", () => {
  it("returns the product list", async () => {
    const res = await request(app).get("/api/products");
    expect(res.status).to.equal(200);
    expect(res.body.products).to.have.length(2);
  });
});

describe("GET /api/quote", () => {
  it("computes a total", async () => {
    const res = await request(app).get("/api/quote?quantity=2&unit_price_cents=500&is_member=1");
    expect(res.status).to.equal(200);
    expect(res.body.total_cents).to.equal(900);
  });
});
