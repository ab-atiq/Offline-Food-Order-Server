const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const ordersRoute = require("./routes/orders");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Always reload menu.json dynamically
app.get("/api/menu", (req, res) => {
  const menuPath = path.join(__dirname, "data", "menu.json");
  const menu = JSON.parse(fs.readFileSync(menuPath, "utf-8"));
  res.json(menu);
});

app.use("/api/orders", ordersRoute);

app.listen(5000, () =>
  console.log("✅ Server running at http://localhost:5000")
);
