const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader) {
    return res.status(401).json({ msg: "No token, authorization denied" });
  }

  // token format: "Bearer <token>"
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.replace("Bearer ", "")
    : authHeader;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ADMIN CHECK
    if (decoded.role !== "admin") {
      return res.status(403).json({ msg: "Access denied: Admins only" });
    }

    // optional: future use
    req.userId = decoded.id;
    req.userRole = decoded.role;

    next();
  } catch (err) {
    res.status(401).json({ msg: "Token is not valid" });
  }
};
