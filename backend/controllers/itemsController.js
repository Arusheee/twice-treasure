const Item = require("../models/item");

const listItems = async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch items" });
  }
};

const createItem = async (req, res) => {
  try {

    // 🔹 collect uploaded image paths
    const imagePaths = req.files
      ? req.files.map(file => `/uploads/${file.filename}`)
      : [];

    const item = new Item({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      size: req.body.size,
      condition: req.body.condition,
      location: req.body.location,
      isDonation: req.body.isDonation,
      images: imagePaths,      // ✅ store images here
      ownerId: req.userId
    });

    await item.save();
    res.json(item);

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Failed to create item" });
  }
};
const updateItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ msg: "Item not found" });
    }

    // 🔐 OWNER CHECK
    if (item.ownerId.toString() !== req.userId) {
      return res.status(403).json({ msg: "Not authorized to edit this item" });
    }

    // Update text fields
    item.name = req.body.name || item.name;
    item.description = req.body.description || item.description;
    item.price = req.body.price || item.price;

    // Append new images if uploaded
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => "/uploads/" + file.filename);
      item.images = [...item.images, ...newImages];
    }

    await item.save();

    res.json(item);

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Update failed" });
  }
};




module.exports = {
  listItems,
  createItem,
  updateItem
};
