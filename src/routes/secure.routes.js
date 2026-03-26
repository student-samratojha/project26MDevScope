const router = require("express").Router();
const secureController = require("../controllers/secure.controller");
const {
  verifyToken,
  verifyUser,
  verifyAdmin,
} = require("../middleware/auth.middleware");
router.get(
  "/admin",
  verifyToken,
  verifyAdmin,
  secureController.getAdminDashboard,
);
router.post(
  "/delete",
  verifyToken,
  verifyAdmin,
  secureController.deleteUser,
);
router.post(
  "/restore",
  verifyToken,
  verifyAdmin,
  secureController.restoreUser,
);
router.get("/user", verifyToken, verifyUser, secureController.getUserDashboard);
module.exports = router;
