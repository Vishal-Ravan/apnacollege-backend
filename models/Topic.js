const mongoose = require("mongoose");

const subTopicSchema = new mongoose.Schema({
  name: String,
  leetcode: String,
  youtube: String,
  article: String,
  level: String,
  status: { type: String, default: "Pending" },
});

const topicSchema = new mongoose.Schema({
  title: String,
  subTopics: [subTopicSchema],
});

module.exports = mongoose.model("Topic", topicSchema);