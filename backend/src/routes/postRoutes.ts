import { Router } from 'express';
import * as postController from '../controllers/postController';

const router = Router();

// Post routes
router.post('/:authorId', postController.createPost);
router.get('/', postController.getAllPosts);
router.get('/user/:userId', postController.getPostsByUser);
router.get('/:postId', postController.getPostById);
router.put('/:postId', postController.updatePost);
router.delete('/:postId', postController.deletePost);

// Like routes
router.post('/:postId/like', postController.likePost);
router.post('/:postId/unlike', postController.unlikePost);

export default router;
