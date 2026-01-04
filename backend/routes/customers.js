const express = require("express");
const db = require("../db/database"); // Ensure this path correctly points to your database.js
const router = express.Router(); // <--- THIS DEFINES THE ROUTER

// GET ALL CUSTOMERS
router.get("/", (req, res) => {
  db.all("SELECT * FROM customers", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// CREATE CUSTOMER
router.post("/", (req, res) => {
  console.log("REQ BODY RECEIVED:", req.body); 

  // Using snake_case to match your database.js schema
  const {
    first_name, 
    last_name,
    phone,
    city,
    state,
    pincode
  } = req.body;

  const sql = `
    INSERT INTO customers 
    (first_name, last_name, phone, city, state, pincode)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  const params = [first_name, last_name, phone, city, state, pincode];

  db.run(sql, params, function (err) {
    if (err) {
      console.error("SQL ERROR:", err.message);
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "Customer added successfully",
      id: this.lastID
    });
  });
});

// GET SINGLE CUSTOMER
router.get("/:id", (req, res) => {
  db.get("SELECT * FROM customers WHERE id = ?", [req.params.id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(row);
  });
});

module.exports = router; // <--- THIS ALLOWS app.js TO IMPORT IT