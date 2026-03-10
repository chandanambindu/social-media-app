import { Request, Response } from 'express';
import Comment from '../models/Comment';
import Post from '../models/Post';
import User from '../models/User';

interface CreateCommentRequest extends Request {
  body: {
    content: string;
    authorId: string;
    parentCommentId?: string;
  };
  params: {
    postId: string;
  };
}

interface UpdateCommentRequest extends Request {
  body: {
    content: string;
  };
  params: {
    commentId: string;
  };
}

interface LikeCommentRequest extends Request {
  body: {
    userId: string;
  };
  params: {
    commentId: string;
  };
}

interface ReplyCommentRequest extends Request {
  body: {
    content: string;
    authorId: string;
  };
  params: {
    commentId: string;
  };
}

interface PaginationQuery {
  page?: string;
  limit?: string;
}

// Create a new comment
export const createComment = async (req: CreateCommentRequest, res: Response): Promise<void> => {
  try {
    const { postId } = req.params;
    const { content, authorId, parentCommentId } = req.body;

    // Verify post exists
    const post = await Post.findById(postId);
    if (!post) {
      res.status(404).json({ success: false, message: 'Post not found' });
      return;
    }

    // Verify user exists
    const user = await User.findById(authorId);
    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    const newComment = await Comment.create({
      content,
      author: authorId,
      post: postId,
      parentComment: parentCommentId || null,
    });

    // Add comment to post
    post.comments.push(newComment._id);
    await post.save();

    const populatedComment = await newComment.populate('author', 'firstName lastName profileImage username');

    res.status(201).json({ success: true, comment: populatedComment });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in createComment:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Get all comments for a post
export const getCommentsByPost = async (req: Request<{ postId: string }, {}, {}, PaginationQuery>, res: Response): Promise<void> => {
  try {
    const { postId } = req.params;
    const page = parseInt(req.query.page || '1');
    const limit = parseInt(req.query.limit || '10');
    const skip = (page - 1) * limit;

    const comments = await Comment.find({ post: postId, parentComment: null })
      .populate('author', 'firstName lastName profileImage username')
      .populate({
        path: 'replies',
        populate: {
          path: 'author',
          select: 'firstName lastName profileImage username',
        },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Comment.countDocuments({ post: postId, parentComment: null });

    res.status(200).json({
      success: true,
      comments,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in getCommentsByPost:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Get single comment
export const getCommentById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { commentId } = req.params;

    const comment = await Comment.findById(commentId)
      .populate('author', 'firstName lastName profileImage username')
      .populate({
        path: 'replies',
        populate: {
          path: 'author',
          select: 'firstName lastName profileImage username',
        },
      });

    if (!comment) {
      res.status(404).json({ success: false, message: 'Comment not found' });
      return;
    }

    res.status(200).json({ success: true, comment });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in getCommentById:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Update comment
export const updateComment = async (req: UpdateCommentRequest, res: Response): Promise<void> => {
  try {
    const { commentId } = req.params;
    const { content } = req.body;

    const comment = await Comment.findByIdAndUpdate(
      commentId,
      {
        content,
        updatedAt: new Date(),
      },
      { new: true }
    ).populate('author', 'firstName lastName profileImage username');

    if (!comment) {
      res.status(404).json({ success: false, message: 'Comment not found' });
      return;
    }

    res.status(200).json({ success: true, comment });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in updateComment:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Delete comment
export const deleteComment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { commentId } = req.params;

    const comment = await Comment.findByIdAndDelete(commentId);

    if (!comment) {
      res.status(404).json({ success: false, message: 'Comment not found' });
      return;
    }

    // Remove comment from post
    await Post.updateOne(
      { _id: comment.post },
      { $pull: { comments: commentId } }
    );

    res.status(200).json({ success: true, message: 'Comment deleted successfully' });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in deleteComment:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Like a comment
export const likeComment = async (req: LikeCommentRequest, res: Response): Promise<void> => {
  try {
    const { commentId } = req.params;
    const { userId } = req.body;

    const comment = await Comment.findById(commentId);

    if (!comment) {
      res.status(404).json({ success: false, message: 'Comment not found' });
      return;
    }

    // Check if already liked
    const alreadyLiked = comment.likes.some((like: any) => like.userId.toString() === userId);

    if (alreadyLiked) {
      res.status(400).json({ success: false, message: 'Comment already liked' });
      return;
    }

    comment.likes.push({ userId: userId as any });
    await comment.save();

    res.status(200).json({ success: true, message: 'Comment liked successfully', comment });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in likeComment:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Unlike a comment
export const unlikeComment = async (req: LikeCommentRequest, res: Response): Promise<void> => {
  try {
    const { commentId } = req.params;
    const { userId } = req.body;

    const comment = await Comment.findById(commentId);

    if (!comment) {
      res.status(404).json({ success: false, message: 'Comment not found' });
      return;
    }

    comment.likes = comment.likes.filter((like: any) => like.userId.toString() !== userId);
    await comment.save();

    res.status(200).json({ success: true, message: 'Comment unliked successfully', comment });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in unlikeComment:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};

// Reply to a comment
export const replyToComment = async (req: ReplyCommentRequest, res: Response): Promise<void> => {
  try {
    const { commentId } = req.params;
    const { content, authorId } = req.body;

    const parentComment = await Comment.findById(commentId);

    if (!parentComment) {
      res.status(404).json({ success: false, message: 'Parent comment not found' });
      return;
    }

    // Verify user exists
    const user = await User.findById(authorId);
    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    const replyComment = await Comment.create({
      content,
      author: authorId,
      post: parentComment.post,
      parentComment: commentId,
    });

    // Add reply to parent comment
    parentComment.replies.push(replyComment._id);
    await parentComment.save();

    const populatedReply = await replyComment.populate('author', 'firstName lastName profileImage username');

    res.status(201).json({ success: true, comment: populatedReply });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in replyToComment:', errorMessage);
    res.status(500).json({ success: false, message: errorMessage });
  }
};
