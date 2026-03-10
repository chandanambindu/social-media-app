import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { IUser, IPost, IComment, ApiResponse, PaginatedResponse } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

class ApiClient {
  private client: AxiosInstance;
  private clerkToken: string | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add Clerk token to requests
    this.client.interceptors.request.use((config: any) => {
      if (this.clerkToken) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${this.clerkToken}`;
      }
      return config;
    });
  }

  // Set Clerk token from outside (called from App.tsx)
  setClerkToken(token: string | null) {
    this.clerkToken = token;
  }

  // ============ USER ENDPOINTS ============
  async createOrUpdateUser(userData: Partial<IUser>): Promise<ApiResponse<IUser>> {
    const response = await this.client.post('/users/create-or-update', userData);
    return response.data;
  }

  async getUser(userId: string): Promise<ApiResponse<IUser>> {
    const response = await this.client.get(`/users/${userId}`);
    return response.data;
  }

  async getUserByClerkId(clerkId: string): Promise<ApiResponse<IUser>> {
    const response = await this.client.get(`/users/clerk/${clerkId}`);
    return response.data;
  }

  async getAllUsers(): Promise<ApiResponse<IUser[]>> {
    const response = await this.client.get('/users');
    return response.data;
  }

  async updateUser(userId: string, userData: Partial<IUser>): Promise<ApiResponse<IUser>> {
    const response = await this.client.put(`/users/${userId}`, userData);
    return response.data;
  }

  async deleteUser(userId: string): Promise<ApiResponse<void>> {
    const response = await this.client.delete(`/users/${userId}`);
    return response.data;
  }

  async followUser(userId: string, targetUserId: string): Promise<ApiResponse<IUser>> {
    const response = await this.client.post(`/users/${targetUserId}/follow`, { userId });
    return response.data;
  }

  async unfollowUser(userId: string, targetUserId: string): Promise<ApiResponse<IUser>> {
    const response = await this.client.post(`/users/${targetUserId}/unfollow`, { userId });
    return response.data;
  }

  // ============ POST ENDPOINTS ============
  async createPost(authorId: string, postData: { content: string; visibility?: string }): Promise<ApiResponse<IPost>> {
    const response = await this.client.post(`/posts/${authorId}`, postData);
    return response.data;
  }

  async getPost(postId: string): Promise<ApiResponse<IPost>> {
    const response = await this.client.get(`/posts/${postId}`);
    return response.data;
  }

  async getAllPosts(page: number = 1, limit: number = 10): Promise<PaginatedResponse<IPost>> {
    const response = await this.client.get('/posts', { params: { page, limit } });
    return response.data;
  }

  async getUserPosts(userId: string, page: number = 1, limit: number = 10): Promise<PaginatedResponse<IPost>> {
    const response = await this.client.get(`/posts/user/${userId}`, { params: { page, limit } });
    return response.data;
  }

  async updatePost(postId: string, postData: Partial<IPost>): Promise<ApiResponse<IPost>> {
    const response = await this.client.put(`/posts/${postId}`, postData);
    return response.data;
  }

  async deletePost(postId: string): Promise<ApiResponse<void>> {
    const response = await this.client.delete(`/posts/${postId}`);
    return response.data;
  }

  async likePost(postId: string, userId: string): Promise<ApiResponse<IPost>> {
    const response = await this.client.post(`/posts/${postId}/like`, { userId });
    return response.data;
  }

  async unlikePost(postId: string, userId: string): Promise<ApiResponse<IPost>> {
    const response = await this.client.post(`/posts/${postId}/unlike`, { userId });
    return response.data;
  }

  // ============ COMMENT ENDPOINTS ============
  async createComment(postId: string, commentData: { content: string; author: string }): Promise<ApiResponse<IComment>> {
    const response = await this.client.post(`/comments/${postId}`, commentData);
    return response.data;
  }

  async getComment(commentId: string): Promise<ApiResponse<IComment>> {
    const response = await this.client.get(`/comments/${commentId}`);
    return response.data;
  }

  async getPostComments(postId: string): Promise<ApiResponse<IComment[]>> {
    const response = await this.client.get(`/comments/post/${postId}`);
    return response.data;
  }

  async updateComment(commentId: string, commentData: Partial<IComment>): Promise<ApiResponse<IComment>> {
    const response = await this.client.put(`/comments/${commentId}`, commentData);
    return response.data;
  }

  async deleteComment(commentId: string): Promise<ApiResponse<void>> {
    const response = await this.client.delete(`/comments/${commentId}`);
    return response.data;
  }

  async replyToComment(commentId: string, replyData: { content: string; author: string }): Promise<ApiResponse<IComment>> {
    const response = await this.client.post(`/comments/${commentId}/reply`, replyData);
    return response.data;
  }

  async likeComment(commentId: string, userId: string): Promise<ApiResponse<IComment>> {
    const response = await this.client.post(`/comments/${commentId}/like`, { userId });
    return response.data;
  }

  async unlikeComment(commentId: string, userId: string): Promise<ApiResponse<IComment>> {
    const response = await this.client.post(`/comments/${commentId}/unlike`, { userId });
    return response.data;
  }

  // ============ HEALTH CHECK ============
  async healthCheck(): Promise<ApiResponse<{ status: string }>> {
    const response = await this.client.get('/health');
    return response.data;
  }
}

export default new ApiClient();
