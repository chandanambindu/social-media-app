import { Request, Response } from 'express';
import Post from '../models/Post';
import User from '../models/User';

interface CreatePostRequest extends Request {
  body: {
    content: string;
    image?: string;
    video?: string;
    visibility?: 'public' | 'private' | 'friends';
  };
  params: {
    authorId: string;
  };
}

interface UpdatePostRequest extends Request {
  body: {
    content?: string;
    image?: string;
    video?: string;
    visibility?: string;
  };
  params: {
    postId: string;
  };
}

interface LikeRequest extends Request {
  body: {
    userId: string;
  };
  params: {
    postId: string;
  };
}

interface PaginationQuery {
  page?: string;
  limit?: string;
}

// Create a new post
export const createPost = async (req: CreatePostRequest, res: Response): Promise<void> => {
  try {
    const { content, image, video, visibility } = req.body;
    const { authorId } = req.params;

    // Verify user exists
    const user = await User.findById(authorId);
    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    const newPost = await Post.create({
      content,
      author: authorId,
      image,
      video,
      visibility: visibility || 'public',
    });

    const populatedPost = await newPost.populate('author', 'firstName lastName profileImage username');

    res.status(201).json({ success: true, post: populatedPost });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in createPost:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Get all posts with pagination
export const getAllPosts = async (req: Request<{}, {}, {}, PaginationQuery>, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page || '1');
    const limit = parseInt(req.query.limit || '10');
    const skip = (page - 1) * limit;

    const posts = await Post.find()
      .populate('author', 'firstName lastName profileImage username')
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'firstName lastName profileImage username',
        },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments();

    res.status(200).json({
      success: true,
      posts,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in getAllPosts:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Get posts by user
export const getPostsByUser = async (req: Request<{ userId: string }, {}, {}, PaginationQuery>, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;
    const page = parseInt(req.query.page || '1');
    const limit = parseInt(req.query.limit || '10');
    const skip = (page - 1) * limit;

    const posts = await Post.find({ author: userId })
      .populate('author', 'firstName lastName profileImage username')
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'firstName lastName profileImage username',
        },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments({ author: userId });

    res.status(200).json({
      success: true,
      posts,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in getPostsByUser:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Get single post
export const getPostById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId)
      .populate('author', 'firstName lastName profileImage username')
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'firstName lastName profileImage username',
        },
      });

    if (!post) {
      res.status(404).json({ success: false, message: 'Post not found' });
      return;
    }

    res.status(200).json({ success: true, post });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in getPostById:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Update post
export const updatePost = async (req: UpdatePostRequest, res: Response): Promise<void> => {
  try {
    const { postId } = req.params;
    const { content, image, video, visibility } = req.body;

    const post = await Post.findByIdAndUpdate(
      postId,
      {
        content,
        image,
        video,
        visibility,
        updatedAt: new Date(),
      },
      { new: true }
    ).populate('author', 'firstName lastName profileImage username');

    if (!post) {
      res.status(404).json({ success: false, message: 'Post not found' });
      return;
    }

    res.status(200).json({ success: true, post });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in updatePost:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Delete post
export const deletePost = async (req: Request, res: Response): Promise<void> => {
  try {
    const { postId } = req.params;

    const post = await Post.findByIdAndDelete(postId);

    if (!post) {
      res.status(404).json({ success: false, message: 'Post not found' });
      return;
    }

    res.status(200).json({ success: true, message: 'Post deleted successfully' });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in deletePost:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Like a post
export const likePost = async (req: LikeRequest, res: Response): Promise<void> => {
  try {
    const { postId } = req.params;
    const { userId } = req.body;

    const post = await Post.findById(postId);

    if (!post) {
      res.status(404).json({ success: false, message: 'Post not found' });
      return;
    }

    // Check if already liked
    const alreadyLiked = post.likes.some((like: any) => like.userId.toString() === userId);

    if (alreadyLiked) {
      res.status(400).json({ success: false, message: 'Post already liked' });
      return;
    }

    post.likes.push({ userId: userId as any });
    await post.save();

    res.status(200).json({ success: true, message: 'Post liked successfully', post });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in likePost:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Unlike a post
export const unlikePost = async (req: LikeRequest, res: Response): Promise<void> => {
  try {
    const { postId } = req.params;
    const { userId } = req.body;

    const post = await Post.findById(postId);

    if (!post) {
      res.status(404).json({ success: false, message: 'Post not found' });
      return;
    }

    post.likes = post.likes.filter((like: any) => like.userId.toString() !== userId);
    await post.save();

    res.status(200).json({ success: true, message: 'Post unliked successfully', post });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in unlikePost:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};
