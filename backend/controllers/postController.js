const Post = require('../models/Post');

// @desc    Get all posts
// @route   GET /api/posts
// @access  Private
const getPosts = async (req, res, next) => {
  try {
    const posts = await Post.find().populate('userId', 'name avatar').sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      message: 'Posts retrieved',
      data: posts,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res, next) => {
  try {
    const { content } = req.body;

    if (!content) {
      res.status(400);
      throw new Error('Please add text to your post');
    }

    const post = await Post.create({
      content,
      userId: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: 'Post created',
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Like a post
// @route   PUT /api/posts/:id/like
// @access  Private
const likePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404);
      throw new Error('Post not found');
    }

    // Check if the post has already been liked
    if (post.likes.includes(req.user.id)) {
      res.status(400);
      throw new Error('Post already liked');
    }

    post.likes.push(req.user.id);
    await post.save();

    res.status(200).json({
      success: true,
      message: 'Post liked',
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPosts,
  createPost,
  likePost,
};
