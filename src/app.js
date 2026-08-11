"use strict";

const express = require("express");
const ordersRouter = require("./routes/orders");

const app = express();
app.use(express.json());
app.use("/api", ordersRouter);

app.get("/health", (req, res) => res.json({ status: "ok" }));

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`storefront-api listening on ${port}`));
}

module.exports = app;
