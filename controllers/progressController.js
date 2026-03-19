const Progress = require("../models/Progress");
const Topic = require("../models/Topic");

exports.getProgress = async (req, res) => {
  const topics = await Topic.find();

  let easy = 0, medium = 0, hard = 0;
  let easyDone = 0, mediumDone = 0, hardDone = 0;

  topics.forEach(t => {
    t.subTopics.forEach(s => {
      if (s.level === "EASY") {
        easy++;
        if (s.status === "Done") easyDone++;
      }
      if (s.level === "MEDIUM") {
        medium++;
        if (s.status === "Done") mediumDone++;
      }
      if (s.level === "HARD") {
        hard++;
        if (s.status === "Done") hardDone++;
      }
    });
  });

  res.json({
    easy: easy ? Math.round((easyDone / easy) * 100) : 0,
    medium: medium ? Math.round((mediumDone / medium) * 100) : 0,
    hard: hard ? Math.round((hardDone / hard) * 100) : 0,
  });
};