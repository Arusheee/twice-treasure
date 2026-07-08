const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ msg: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, passwordHash: hashed });
    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role},
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    user.passwordHash = undefined;
    res.json({ token, user });

  } catch (err) {
    console.error("Signup Error:", err);
    res.status(500).json({
      msg: "Server error",
      error: err.message
    });
  }
};

exports.login = async (req, res) => {

  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    user.passwordHash = undefined;

    return res.json({ token, user });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Server error" });
  }
};
