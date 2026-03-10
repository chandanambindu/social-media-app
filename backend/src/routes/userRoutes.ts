import { Router } from 'express';
import * as userController from '../controllers/userController';

const router = Router();

// User routes
router.post('/create-or-update', userController.createOrUpdateUser);
router.get('/:userId', userController.getUserProfile);
router.get('/clerk/:clerkId', userController.getUserByClerkId);
router.put('/:userId', userController.updateUserProfile);
router.delete('/:userId', userController.deleteUser);
router.get('/', userController.getAllUsers);

// Follow routes
router.post('/:userId/follow', userController.followUser);
router.post('/:userId/unfollow', userController.unfollowUser);

export default router;
