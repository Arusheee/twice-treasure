const NGO = require("../models/NGO");

exports.listNGOs = async (req, res) => {
  try {
    const ngos = await NGO.find();
    res.json(ngos);
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch NGOs" });
  }
};

exports.createNGO = async (req, res) => {
  try {
    const ngo = new NGO({
      name: req.body.name,
      description: req.body.description,
      address: req.body.address,
      contact: req.body.contact,
    });

    await ngo.save();
    res.json(ngo);
  } catch (err) {
    res.status(500).json({ msg: "Failed to create NGO" });
  }
};
exports.verifyNGO = async (req, res) => {
  try {
    const { id } = req.params;

    const ngo = await NGO.findById(id);
    if (!ngo) {
      return res.status(404).json({ msg: "NGO not found" });
    }

    ngo.verified = true;
    await ngo.save();

    res.json({ msg: "NGO verified successfully", ngo });
  } catch (err) {
    res.status(500).json({ msg: "Failed to verify NGO" });
  }
};
