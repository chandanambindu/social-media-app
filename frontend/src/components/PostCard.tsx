import React, { useState, useEffect } from 'react';
import { IPost, IUser, ILike } from '@/types';
import api from '@/services/api';

interface PostCardProps {
  post: IPost;
  currentUser: IUser | null;
  onPostUpdated: (post: IPost) => void;
  onPostDeleted: (postId: string) => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, currentUser, onPostUpdated, onPostDeleted }: PostCardProps) => {
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [likeCount, setLikeCount] = useState<number>(post.likes.length);
  const [loading, setLoading] = useState<boolean>(false);
  const [author, setAuthor] = useState<IUser | null>(null);

  useEffect(() => {
    if (typeof post.author === 'string') {
      fetchAuthor();
    } else {
      setAuthor(post.author);
    }

    // Check if current user liked this post
    if (currentUser) {
      setIsLiked(post.likes.some((like: ILike) => like.userId === currentUser._id));
    }
  }, [post, currentUser]);

  const fetchAuthor = async () => {
    try {
      if (typeof post.author === 'string') {
        const response = await api.getUser(post.author);
        if (response.data) {
          setAuthor(response.data);
        }
      }
    } catch (error: any) {
      console.error('Failed to fetch author:', error);
    }
  };

  const handleLike = async () => {
    if (!currentUser || loading) return;

    setLoading(true);
    try {
      let response;
      if (isLiked) {
        response = await api.unlikePost(post._id, currentUser._id);
        setLikeCount((prev: number) => Math.max(0, prev - 1));
      } else {
        response = await api.likePost(post._id, currentUser._id);
        setLikeCount((prev: number) => prev + 1);
      }

      setIsLiked(!isLiked);
      if (response.data) {
        onPostUpdated(response.data);
      }
    } catch (error: any) {
      console.error('Failed to toggle like:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!currentUser || loading) return;

    if (confirm('Are you sure you want to delete this post?')) {
      setLoading(true);
      try {
        await api.deletePost(post._id);
        onPostDeleted(post._id);
      } catch (error: any) {
        console.error('Failed to delete post:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const isAuthor = currentUser && author && currentUser._id === author._id;

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-4">
      {/* Author Info */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-4">
          {author?.profilePicture && (
            <img
              src={author.profilePicture}
              alt={author.displayName}
              className="w-12 h-12 rounded-full object-cover"
            />
          )}
          <div>
            <h3 className="font-semibold text-lg">{author?.displayName || 'Unknown'}</h3>
            <p className="text-gray-500 text-sm">@{author?.username || 'unknown'}</p>
          </div>
        </div>

        {isAuthor && (
          <button
            onClick={handleDelete}
            disabled={loading}
            className="text-red-500 hover:text-red-700 text-sm disabled:opacity-50"
          >
            Delete
          </button>
        )}
      </div>

      {/* Post Content */}
      <p className="text-gray-800 mb-4 break-words">{post.content}</p>

      {/* Metadata */}
      <div className="text-gray-500 text-sm mb-4">
        {new Date(post.createdAt).toLocaleDateString()} {new Date(post.createdAt).toLocaleTimeString()}
      </div>

      {/* Actions */}
      <div className="flex gap-6 border-t pt-4">
        <button
          onClick={handleLike}
          disabled={loading || !currentUser}
          className={`flex items-center gap-2 text-sm font-semibold transition ${
            isLiked
              ? 'text-red-500 hover:text-red-700'
              : 'text-gray-500 hover:text-red-500'
          } disabled:opacity-50`}
        >
          ❤️ {likeCount}
        </button>

        <button className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-primary transition">
          💬 {post.comments?.length || 0}
        </button>

        <div className="text-xs text-gray-400">
          {post.visibility === 'public' ? '🌍 Public' : post.visibility === 'friends' ? '👥 Friends' : '🔒 Private'}
        </div>
      </div>
    </div>
  );
};
