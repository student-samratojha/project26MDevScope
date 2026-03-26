const router = require("express").Router();
const gitHubController = require("../controllers/github.controller");
const { verifyToken, verifyUser } = require("../middleware/auth.middleware");
router.post("/search",verifyToken,verifyUser, gitHubController.searchGithubProfile);
module.exports = router;