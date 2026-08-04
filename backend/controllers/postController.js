const Post = require('../models/Post');
const Activity = require('../models/Activity');

// @desc    Get all posts
// @route   GET /api/posts
// @access  Private
const getPosts = async (req, res, next) => {
  try {
    const posts = await Post.find()
      .populate('userId', 'name avatar')
      .populate('comments.userId', 'name avatar')
      .sort({ createdAt: -1 });

    const formattedPosts = posts.map(post => {
      const isLiked = post.likes.includes(req.user.id);
      return {
        id: post._id,
        author: post.userId ? post.userId.name : 'Anonymous',
        avatar: post.userId ? post.userId.avatar : '🌿',
        content: post.content,
        likes: post.likes.length,
        liked: isLiked,
        comments: post.comments ? post.comments.map(c => ({
          id: c._id,
          userId: c.userId ? c.userId._id : null,
          author: c.userId ? (c.userId.name || 'Anonymous') : 'Anonymous',
          avatar: c.userId ? (c.userId.avatar || '🌿') : '🌿',
          content: c.content,
          timestamp: c.createdAt,
        })) : [],
        timestamp: post.createdAt,
        tags: post.tags || ['ecotrack', 'update'],
      };
    });

    res.status(200).json({
      success: true,
      message: 'Posts retrieved',
      data: formattedPosts,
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
    const { content, tags } = req.body;

    if (!content) {
      res.status(400);
      throw new Error('Please add text to your post');
    }

    const post = await Post.create({
      content,
      tags: tags || ['ecotrack', 'update'],
      userId: req.user.id,
    });

    // Log Activity
    await Activity.create({
      userId: req.user.id,
      type: 'goal_progress', // Map as a general update / progress icon
      icon: '🌿',
      title: 'Shared a community post',
      description: content.substring(0, 50) + (content.length > 50 ? '...' : ''),
      points: 0,
    });

    const populatedPost = await Post.findById(post._id)
      .populate('userId', 'name avatar')
      .populate('comments.userId', 'name avatar');

    const formattedPost = {
      id: populatedPost._id,
      author: populatedPost.userId ? populatedPost.userId.name : 'Anonymous',
      avatar: populatedPost.userId ? populatedPost.userId.avatar : '🌿',
      content: populatedPost.content,
      likes: populatedPost.likes.length,
      liked: false,
      comments: [],
      timestamp: populatedPost.createdAt,
      tags: populatedPost.tags,
    };

    res.status(201).json({
      success: true,
      message: 'Post created',
      data: formattedPost,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Like/Unlike a post
// @route   PUT /api/posts/:id/like
// @access  Private
const likePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404);
      throw new Error('Post not found');
    }

    const isLiked = post.likes.includes(req.user.id);

    if (isLiked) {
      // Unlike
      post.likes = post.likes.filter(id => id.toString() !== req.user.id);
    } else {
      // Like
      post.likes.push(req.user.id);
    }

    await post.save();
    const populated = await Post.findById(post._id)
      .populate('userId', 'name avatar')
      .populate('comments.userId', 'name avatar');

    const formattedPost = {
      id: populated._id,
      author: populated.userId ? populated.userId.name : 'Anonymous',
      avatar: populated.userId ? populated.userId.avatar : '🌿',
      content: populated.content,
      likes: populated.likes.length,
      liked: !isLiked,
      comments: populated.comments ? populated.comments.map(c => ({
        id: c._id,
        userId: c.userId ? c.userId._id : null,
        author: c.userId ? (c.userId.name || 'Anonymous') : 'Anonymous',
        avatar: c.userId ? (c.userId.avatar || '🌿') : '🌿',
        content: c.content,
        timestamp: c.createdAt,
      })) : [],
      timestamp: populated.createdAt,
      tags: populated.tags,
    };

    res.status(200).json({
      success: true,
      message: isLiked ? 'Post unliked' : 'Post liked',
      data: formattedPost,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add comment to a post
// @route   POST /api/posts/:id/comments
// @access  Private
const addComment = async (req, res, next) => {
  try {
    const { content } = req.body;

    if (!content) {
      res.status(400);
      throw new Error('Please add text to your comment');
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404);
      throw new Error('Post not found');
    }

    // Add the comment
    post.comments.push({
      userId: req.user.id,
      content,
    });

    await post.save();

    const populated = await Post.findById(post._id)
      .populate('userId', 'name avatar')
      .populate('comments.userId', 'name avatar');

    const formattedPost = {
      id: populated._id,
      author: populated.userId ? populated.userId.name : 'Anonymous',
      avatar: populated.userId ? populated.userId.avatar : '🌿',
      content: populated.content,
      likes: populated.likes.length,
      liked: populated.likes.includes(req.user.id),
      comments: populated.comments ? populated.comments.map(c => ({
        id: c._id,
        userId: c.userId ? c.userId._id : null,
        author: c.userId ? (c.userId.name || 'Anonymous') : 'Anonymous',
        avatar: c.userId ? (c.userId.avatar || '🌿') : '🌿',
        content: c.content,
        timestamp: c.createdAt,
      })) : [],
      timestamp: populated.createdAt,
      tags: populated.tags,
    };

    res.status(201).json({
      success: true,
      message: 'Comment added',
      data: formattedPost,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPosts,
  createPost,
  likePost,
  addComment,
};
