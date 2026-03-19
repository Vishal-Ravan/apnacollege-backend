const router = require("express").Router();
const {
  getTopics,
  addTopic,
  updateStatus,
} = require("../controllers/topicController");

router.get("/", getTopics);
router.post("/", addTopic);
router.put("/:topicId/:subId", updateStatus);

module.exports = router;