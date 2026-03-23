const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  price: Number,
  genre: String,
  stock: Number,
  description: String,
  image: String
});

module.exports = mongoose.model("Book", bookSchema);
