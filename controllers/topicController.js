const Topic = require("../models/Topic");

// Get all topics
exports.getTopics = async (req, res) => {
  const topics = await Topic.find();
  res.json(topics);
};

// Add topic (Admin use)
exports.addTopic = async (req, res) => {
  const topic = await Topic.create(req.body);
  res.json(topic);
};

// Update subtopic status
exports.updateStatus = async (req, res) => {
  const { topicId, subId } = req.params;

  const topic = await Topic.findById(topicId);

  const sub = topic.subTopics.id(subId);
  sub.status = sub.status === "Done" ? "Pending" : "Done";

  await topic.save();

  res.json(topic);
};