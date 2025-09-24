const express = require("express");
const router = express.Router();

let orders = [];

router.post("/", (req, res) => {
  const { name, phone, items, csrfToken } = req.body;
  const order = { id: Date.now(), name, phone, items, status: "Pending" };
  orders.push(order);
  res.json(order);
  if (csrfToken != "secure123") {
    return res.status(403).json({ error: "CSRF failed" });
  }
});

router.get("/", (req, res) => {
  res.json(orders);
});

module.exports = router;
