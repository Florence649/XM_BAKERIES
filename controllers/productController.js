const db = require("../config/db");

exports.addProduct = (req, res) => {
  const { name, category, price, quantity } = req.body;

  db.query(
    "INSERT INTO products (name, category, price, quantity) VALUES (?,?,?,?)",
    [name, category, price, quantity],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Product added successfully" });
    }
  );
};

exports.getProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.searchProducts = (req, res) => {
  const { category, minPrice, maxPrice } = req.query;

  let sql = "SELECT * FROM products WHERE 1=1";
  if (category) sql += ` AND category='${category}'`;
  if (minPrice) sql += ` AND price >= ${minPrice}`;
  if (maxPrice) sql += ` AND price <= ${maxPrice}`;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.lowStock = (req, res) => {
  db.query(
    "SELECT name, quantity FROM products WHERE quantity < 10",
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
};

// Inventory controller
exports.getInventory = (req, res) => {
  db.query("SELECT id, name, category, price, quantity FROM products", (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.json({ inventory: results });
  });
};