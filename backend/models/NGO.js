const mongoose = require('mongoose');

const NGOSchema = new mongoose.Schema({
  name: { type: String, required: true },
  verified:{ 
    type: Boolean, 
    default: false},
  logo: String,
  location: String,
  description: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("NGO", NGOSchema);
