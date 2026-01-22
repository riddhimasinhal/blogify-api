
// const express = require('express');
// const router = express.Router();

// // 1. Import the controller
// const postController = require('../controllers/posts.controller.js');

// // 2. Use the controller function as the route handler
// // The router's job is now just to connect the path '/' to the 'getAllPosts' function.
// router.get('/', postController.getAllPosts);

// // We can remove the old inline function entirely!
// // router.get('/', (req, res) => { ... }); // This is now gone

// module.exports = router;
// src/routes/posts.routes.js

const express = require("express");
const router = express.Router();
const postsController = require("../controllers/posts.controller");

// GET /api/v1/posts
router.get("/", postsController.getAllPosts);

// GET /api/v1/posts/:postId
router.get("/:postId", postsController.getPostById);

module.exports = router;
