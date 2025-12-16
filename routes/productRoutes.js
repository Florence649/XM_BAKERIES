const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");

const {
  addProduct,
  getProducts,
  searchProducts,
  lowStock,
  getInventory
} = require("../controllers/productController");

// Existing routes
router.post("/add", auth, roleMiddleware(["admin", "staff"]), addProduct);
router.get("/", getProducts);
router.get("/search", searchProducts);
router.get("/low-stock", auth, roleMiddleware(["admin", "staff"]), lowStock);

// ✅ Inventory route
router.get("/inventory", auth, roleMiddleware(["admin", "staff"]), getInventory);

module.exports = router;
