const router = require("express").Router();
const { getProgress } = require("../controllers/progressController");

router.get("/", getProgress);

module.exports = router;