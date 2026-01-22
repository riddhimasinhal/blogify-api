// // src/controllers/posts.controller.js

// // This function will be our handler for "GET /api/v1/posts"
// const getAllPosts = (req, res) => {
//   // For now, the "business logic" is simple.
//   // In the future, this is where we would call a service to get data from a database.
//   const posts = [
//     { id: 1, title: 'Controller Post 1' },
//     { id: 2, title: 'Controller Post 2' }
//   ];

//   // The controller's job is to send the final response.
//   res.status(200).json({
//     message: 'Posts fetched successfully',
//     data: posts
//   });
// };

// // We export the function in an object so we can easily add more functions later.
// module.exports = {
//   getAllPosts,
// };
// src/controllers/posts.controller.js

// GET all posts
const getAllPosts = (req, res) => {
  res.status(200).json({
    message: "All posts fetched successfully",
  });
};

// GET single post by ID (URL PARAM)
const getPostById = (req, res) => {
  const postId = req.params.postId;

  res.status(200).json({
    message: `You requested post with ID: ${postId}`,
  });
};

module.exports = {
  getAllPosts,
  getPostById,
};
