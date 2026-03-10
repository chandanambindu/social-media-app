// User Types
export interface IUser {
  _id: string;
  clerkId: string;
  email: string;
  username: string;
  displayName: string;
  profilePicture?: string;
  bio?: string;
  followers: IFollower[];
  following: IFollower[];
  createdAt: string;
  updatedAt: string;
}

export interface IFollower {
  userId: string;
  followedAt: string;
}

// Post Types
export interface IPost {
  _id: string;
  content: string;
  author: IUser | string;
  likes: ILike[];
  comments: string[];
  visibility: 'public' | 'private' | 'friends';
  createdAt: string;
  updatedAt: string;
}

export interface ILike {
  userId: string;
  likedAt: string;
}

// Comment Types
export interface IComment {
  _id: string;
  content: string;
  author: IUser | string;
  post: string;
  parentComment?: string;
  replies: string[];
  likes: ILike[];
  createdAt: string;
  updatedAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
  };
}
