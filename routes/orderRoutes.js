const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { placeOrder, getOrders } = require("../controllers/orderController");

router.post("/place", auth, placeOrder);
router.get("/", auth, getOrders);

router.get("/:id/items", auth, (req, res) => {
  const db = require("../config/db");
  db.query(
    `SELECT products.name, order_items.quantity, order_items.price
     FROM order_items
     JOIN products ON order_items.product_id = products.id
     WHERE order_items.order_id = ?`,
    [req.params.id],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});

module.exports = router;
