const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: Object,
  books: Array,
  totalPrice: Number,
  status: { type: String, default: "Pending" }
});

module.exports = mongoose.model("Order", orderSchema);
