import axios from 'axios';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
class ApiClient {
    constructor() {
        Object.defineProperty(this, "client", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "clerkToken", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: null
        });
        this.client = axios.create({
            baseURL: API_BASE_URL,
            headers: {
                'Content-Type': 'application/json',
            },
        });
        // Add Clerk token to requests
        this.client.interceptors.request.use((config) => {
            if (this.clerkToken) {
                config.headers.Authorization = `Bearer ${this.clerkToken}`;
            }
            return config;
        });
    }
    // Set Clerk token from outside (called from App.tsx)
    setClerkToken(token) {
        this.clerkToken = token;
    }
    // ============ USER ENDPOINTS ============
    async createOrUpdateUser(userData) {
        const response = await this.client.post('/users/create-or-update', userData);
        return response.data;
    }
    async getUser(userId) {
        const response = await this.client.get(`/users/${userId}`);
        return response.data;
    }
    async getUserByClerkId(clerkId) {
        const response = await this.client.get(`/users/clerk/${clerkId}`);
        return response.data;
    }
    async getAllUsers() {
        const response = await this.client.get('/users');
        return response.data;
    }
    async updateUser(userId, userData) {
        const response = await this.client.put(`/users/${userId}`, userData);
        return response.data;
    }
    async deleteUser(userId) {
        const response = await this.client.delete(`/users/${userId}`);
        return response.data;
    }
    async followUser(userId, targetUserId) {
        const response = await this.client.post(`/users/${targetUserId}/follow`, { userId });
        return response.data;
    }
    async unfollowUser(userId, targetUserId) {
        const response = await this.client.post(`/users/${targetUserId}/unfollow`, { userId });
        return response.data;
    }
    // ============ POST ENDPOINTS ============
    async createPost(authorId, postData) {
        const response = await this.client.post(`/posts/${authorId}`, postData);
        return response.data;
    }
    async getPost(postId) {
        const response = await this.client.get(`/posts/${postId}`);
        return response.data;
    }
    async getAllPosts(page = 1, limit = 10) {
        const response = await this.client.get('/posts', { params: { page, limit } });
        return response.data;
    }
    async getUserPosts(userId, page = 1, limit = 10) {
        const response = await this.client.get(`/posts/user/${userId}`, { params: { page, limit } });
        return response.data;
    }
    async updatePost(postId, postData) {
        const response = await this.client.put(`/posts/${postId}`, postData);
        return response.data;
    }
    async deletePost(postId) {
        const response = await this.client.delete(`/posts/${postId}`);
        return response.data;
    }
    async likePost(postId, userId) {
        const response = await this.client.post(`/posts/${postId}/like`, { userId });
        return response.data;
    }
    async unlikePost(postId, userId) {
        const response = await this.client.post(`/posts/${postId}/unlike`, { userId });
        return response.data;
    }
    // ============ COMMENT ENDPOINTS ============
    async createComment(postId, commentData) {
        const response = await this.client.post(`/comments/${postId}`, commentData);
        return response.data;
    }
    async getComment(commentId) {
        const response = await this.client.get(`/comments/${commentId}`);
        return response.data;
    }
    async getPostComments(postId) {
        const response = await this.client.get(`/comments/post/${postId}`);
        return response.data;
    }
    async updateComment(commentId, commentData) {
        const response = await this.client.put(`/comments/${commentId}`, commentData);
        return response.data;
    }
    async deleteComment(commentId) {
        const response = await this.client.delete(`/comments/${commentId}`);
        return response.data;
    }
    async replyToComment(commentId, replyData) {
        const response = await this.client.post(`/comments/${commentId}/reply`, replyData);
        return response.data;
    }
    async likeComment(commentId, userId) {
        const response = await this.client.post(`/comments/${commentId}/like`, { userId });
        return response.data;
    }
    async unlikeComment(commentId, userId) {
        const response = await this.client.post(`/comments/${commentId}/unlike`, { userId });
        return response.data;
    }
    // ============ HEALTH CHECK ============
    async healthCheck() {
        const response = await this.client.get('/health');
        return response.data;
    }
}
export default new ApiClient();
