const router = require("express").Router();
const { listItems, createItem, updateItem } = require("../controllers/itemsController");
const auth = require("../middleware/auth");
const upload = require("../config/multer");

router.get("/", listItems);
router.post("/", auth, upload.array("images", 5), createItem);
router.put("/:id", auth, upload.array("images", 5), updateItem);

module.exports = router;


