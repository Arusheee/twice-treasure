const router = require("express").Router();
const { listNGOs, createNGO, verifyNGO } = require("../controllers/ngosController");
const auth = require("../middleware/auth");
const adminAuth = require("../middleware/adminAuth");

router.get("/", listNGOs);                 // public
router.post("/", auth, createNGO);         // logged-in user
router.patch("/:id/verify", auth, adminAuth, verifyNGO); // ✅ ADMIN ONLY

module.exports = router;
