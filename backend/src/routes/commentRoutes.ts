import { Router } from 'express';
import * as commentController from '../controllers/commentController';

const router = Router();

// Comment routes
router.post('/:postId', commentController.createComment);
router.get('/post/:postId', commentController.getCommentsByPost);
router.get('/:commentId', commentController.getCommentById);
router.put('/:commentId', commentController.updateComment);
router.delete('/:commentId', commentController.deleteComment);

// Like routes
router.post('/:commentId/like', commentController.likeComment);
router.post('/:commentId/unlike', commentController.unlikeComment);

// Reply routes
router.post('/:commentId/reply', commentController.replyToComment);

export default router;
