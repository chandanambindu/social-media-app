import React, { useState } from 'react';
import { IComment, IUser } from '@/types';
import api from '@/services/api';

interface CommentSectionProps {
  postId: string;
  comments: IComment[];
  currentUser: IUser | null;
  onCommentAdded: (comment: IComment) => void;
}

export const CommentSection: React.FC<CommentSectionProps> = ({
  postId,
  comments,
  currentUser,
  onCommentAdded,
}) => {
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [showComments, setShowComments] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !currentUser) return;

    setLoading(true);
    try {
      const response = await api.createComment(postId, {
        content: newComment,
        author: currentUser._id,
      });

      if (response.data) {
        setNewComment('');
        onCommentAdded(response.data);
      }
    } catch (error) {
      console.error('Failed to add comment:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 border-t pt-4">
      {/* Comment Input */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder={currentUser ? 'Add a comment...' : 'Sign in to comment'}
            disabled={!currentUser || loading}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!currentUser || loading || !newComment.trim()}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? '...' : 'Post'}
          </button>
        </div>
      </form>

      {/* Comments Toggle */}
      <button
        onClick={() => setShowComments(!showComments)}
        className="text-primary hover:underline text-sm font-semibold"
      >
        {showComments ? 'Hide' : 'Show'} Comments ({comments?.length || 0})
      </button>

      {/* Comments List */}
      {showComments && (
        <div className="mt-4 space-y-3">
          {comments && comments.length > 0 ? (
            comments.map((comment) => (
              <div key={comment._id} className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm font-semibold text-gray-800">
                  {typeof comment.author === 'string' ? 'Anonymous' : comment.author.displayName}
                </p>
                <p className="text-sm text-gray-700 mt-1">{comment.content}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {new Date(comment.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-sm">No comments yet</p>
          )}
        </div>
      )}
    </div>
  );
};
