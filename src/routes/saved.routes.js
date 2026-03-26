const router = require("express").Router();
const savedController = require("../controllers/saved.controller");
const { verifyToken, verifyUser } = require("../middleware/auth.middleware");
router.post("/save",verifyToken,verifyUser, savedController.saveProfile);
router.post("/delete",verifyToken, savedController.deleteProfile);
module.exports = router;
