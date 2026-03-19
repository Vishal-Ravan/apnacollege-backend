const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Topic = require("./models/Topic");

dotenv.config();
connectDB();

const seedData = [
  {
    title: "Algorithms",
    subTopics: [
      {
        name: "Sorting Algorithms",
        leetcode: "https://leetcode.com/tag/sorting/",
        youtube: "https://youtube.com/results?search_query=sorting+algorithms",
        article: "https://www.geeksforgeeks.org/sorting-algorithms/",
        level: "EASY",
        status: "Done",
      },
      {
        name: "Searching Algorithms",
        leetcode: "https://leetcode.com/tag/search/",
        youtube: "https://youtube.com/results?search_query=searching+algorithms",
        article: "https://www.geeksforgeeks.org/searching-algorithms/",
        level: "EASY",
      },
      {
        name: "Dynamic Programming",
        leetcode: "https://leetcode.com/tag/dynamic-programming/",
        youtube: "https://youtube.com/results?search_query=dynamic+programming",
        article: "https://www.geeksforgeeks.org/dynamic-programming/",
        level: "MEDIUM",
      },
      {
        name: "Greedy Algorithms",
        leetcode: "https://leetcode.com/tag/greedy/",
        youtube: "https://youtube.com/results?search_query=greedy+algorithms",
        article: "https://www.geeksforgeeks.org/greedy-algorithms/",
        level: "MEDIUM",
      },
      {
        name: "Divide and Conquer",
        leetcode: "https://leetcode.com/tag/divide-and-conquer/",
        youtube: "https://youtube.com/results?search_query=divide+and+conquer",
        article: "https://www.geeksforgeeks.org/divide-and-conquer/",
        level: "MEDIUM",
        status: "Done",
      },
      {
        name: "Backtracking",
        leetcode: "https://leetcode.com/tag/backtracking/",
        youtube: "https://youtube.com/results?search_query=backtracking",
        article: "https://www.geeksforgeeks.org/backtracking-algorithms/",
        level: "HARD",
      },
    ],
  },
  {
    title: "Data Structures",
    subTopics: [
      {
        name: "Arrays",
        leetcode: "https://leetcode.com/tag/array/",
        youtube: "https://youtube.com/results?search_query=arrays",
        article: "https://www.geeksforgeeks.org/array-data-structure/",
        level: "EASY",
      },
      {
        name: "Linked List",
        leetcode: "https://leetcode.com/tag/linked-list/",
        youtube: "https://youtube.com/results?search_query=linked+list",
        article: "https://www.geeksforgeeks.org/data-structures/linked-list/",
        level: "EASY",
      },
      {
        name: "Stack",
        leetcode: "https://leetcode.com/tag/stack/",
        youtube: "https://youtube.com/results?search_query=stack",
        article: "https://www.geeksforgeeks.org/stack-data-structure/",
        level: "EASY",
      },
      {
        name: "Queue",
        leetcode: "https://leetcode.com/tag/queue/",
        youtube: "https://youtube.com/results?search_query=queue",
        article: "https://www.geeksforgeeks.org/queue-data-structure/",
        level: "EASY",
      },
    ],
  },
  {
    title: "Databases",
    subTopics: [
      {
        name: "SQL Basics",
        leetcode: "https://leetcode.com/problemset/database/",
        youtube: "https://youtube.com/results?search_query=sql+basics",
        article: "https://www.geeksforgeeks.org/sql-tutorial/",
        level: "EASY",
      },
      {
        name: "Indexing",
        leetcode: "",
        youtube: "https://youtube.com/results?search_query=database+indexing",
        article: "https://www.geeksforgeeks.org/database-indexing/",
        level: "MEDIUM",
      },
    ],
  },
];

const seedDB = async () => {
  try {
    await Topic.deleteMany();
    console.log("Old Data Deleted");

    await Topic.insertMany(seedData);
    console.log("Seed Data Inserted");

    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

seedDB();