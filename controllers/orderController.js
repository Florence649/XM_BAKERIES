const db = require("../config/db");

/*
 Place Order
 Body Example:
 {
   "user_id": 1,
   "items": [
     { "product_id": 2, "quantity": 3 },
     { "product_id": 1, "quantity": 2 }
   ]
 }
*/
exports.placeOrder = (req, res) => {
  const { user_id, items } = req.body;

  let totalPrice = 0;

  // 1. Calculate total price
  const getPricePromises = items.map(item => {
    return new Promise((resolve, reject) => {
      db.query(
        "SELECT price FROM products WHERE id=?",
        [item.product_id],
        (err, result) => {
          if (err) reject(err);
          totalPrice += result[0].price * item.quantity;
          resolve();
        }
      );
    });
  });

  Promise.all(getPricePromises)
    .then(() => {
      // 2. Insert into orders table
      db.query(
        "INSERT INTO orders (user_id, total_price, status) VALUES (?,?,?)",
        [user_id, totalPrice, "Pending"],
        (err, orderResult) => {
          if (err) return res.status(500).json(err);

          const orderId = orderResult.insertId;

          // 3. Insert into order_items + update inventory
          items.forEach(item => {
            db.query(
              "SELECT price FROM products WHERE id=?",
              [item.product_id],
              (err, product) => {
                const price = product[0].price;

                db.query(
                  "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?,?,?,?)",
                  [orderId, item.product_id, item.quantity, price]
                );

                db.query(
                  "UPDATE products SET quantity = quantity - ? WHERE id=?",
                  [item.quantity, item.product_id]
                );
              }
            );
          });

          res.json({
            message: "Order placed successfully",
            order_id: orderId
          });
        }
      );
    })
    .catch(err => res.status(500).json(err));
};

/* View Orders */
exports.getOrders = (req, res) => {
  db.query(
    `SELECT orders.id, users.name, orders.total_price, orders.status, orders.created_at
     FROM orders
     JOIN users ON orders.user_id = users.id`,
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
};
