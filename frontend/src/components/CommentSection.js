import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import api from '@/services/api';
export const CommentSection = ({ postId, comments, currentUser, onCommentAdded, }) => {
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim() || !currentUser)
            return;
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
        }
        catch (error) {
            console.error('Failed to add comment:', error);
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("div", { className: "mt-4 border-t pt-4", children: [_jsx("form", { onSubmit: handleSubmit, className: "mb-4", children: _jsxs("div", { className: "flex gap-2", children: [_jsx("input", { type: "text", value: newComment, onChange: (e) => setNewComment(e.target.value), placeholder: currentUser ? 'Add a comment...' : 'Sign in to comment', disabled: !currentUser || loading, className: "flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50" }), _jsx("button", { type: "submit", disabled: !currentUser || loading || !newComment.trim(), className: "px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50", children: loading ? '...' : 'Post' })] }) }), _jsxs("button", { onClick: () => setShowComments(!showComments), className: "text-primary hover:underline text-sm font-semibold", children: [showComments ? 'Hide' : 'Show', " Comments (", comments?.length || 0, ")"] }), showComments && (_jsx("div", { className: "mt-4 space-y-3", children: comments && comments.length > 0 ? (comments.map((comment) => (_jsxs("div", { className: "bg-gray-50 p-3 rounded-lg", children: [_jsx("p", { className: "text-sm font-semibold text-gray-800", children: typeof comment.author === 'string' ? 'Anonymous' : comment.author.displayName }), _jsx("p", { className: "text-sm text-gray-700 mt-1", children: comment.content }), _jsx("p", { className: "text-xs text-gray-500 mt-2", children: new Date(comment.createdAt).toLocaleDateString() })] }, comment._id)))) : (_jsx("p", { className: "text-gray-500 text-sm", children: "No comments yet" })) }))] }));
};
