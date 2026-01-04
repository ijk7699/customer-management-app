const express = require("express");
const cors = require("cors");

const customersRoutes = require("./routes/customers");
const addressesRoutes = require("./routes/addresses");

const app = express();
const PORT = 5000;

/* 🔥 REQUIRED MIDDLEWARE */
app.use(cors());
app.use(express.json()); // <<< THIS IS THE FIX
app.use(express.urlencoded({ extended: true }));

/* ROUTES */
app.use("/customers", customersRoutes);
app.use("/addresses", addressesRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
