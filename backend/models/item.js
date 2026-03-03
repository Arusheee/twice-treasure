const upload = require("../middleware/upload");
const mongoose = require('mongoose');
const ItemSchema = new mongoose.Schema({
  name: String,
  description: String,
  images: [String],
  category: String,
  size: String,
  condition: String,
  price: Number,
  isDonation: Boolean,
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  location: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Item", ItemSchema);
