import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import api from '@/services/api';
export const PostCard = ({ post, currentUser, onPostUpdated, onPostDeleted }) => {
    const [isLiked, setIsLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(post.likes.length);
    const [loading, setLoading] = useState(false);
    const [author, setAuthor] = useState(null);
    useEffect(() => {
        if (typeof post.author === 'string') {
            fetchAuthor();
        }
        else {
            setAuthor(post.author);
        }
        // Check if current user liked this post
        if (currentUser) {
            setIsLiked(post.likes.some((like) => like.userId === currentUser._id));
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
        }
        catch (error) {
            console.error('Failed to fetch author:', error);
        }
    };
    const handleLike = async () => {
        if (!currentUser || loading)
            return;
        setLoading(true);
        try {
            let response;
            if (isLiked) {
                response = await api.unlikePost(post._id, currentUser._id);
                setLikeCount((prev) => Math.max(0, prev - 1));
            }
            else {
                response = await api.likePost(post._id, currentUser._id);
                setLikeCount((prev) => prev + 1);
            }
            setIsLiked(!isLiked);
            if (response.data) {
                onPostUpdated(response.data);
            }
        }
        catch (error) {
            console.error('Failed to toggle like:', error);
        }
        finally {
            setLoading(false);
        }
    };
    const handleDelete = async () => {
        if (!currentUser || loading)
            return;
        if (confirm('Are you sure you want to delete this post?')) {
            setLoading(true);
            try {
                await api.deletePost(post._id);
                onPostDeleted(post._id);
            }
            catch (error) {
                console.error('Failed to delete post:', error);
            }
            finally {
                setLoading(false);
            }
        }
    };
    const isAuthor = currentUser && author && currentUser._id === author._id;
    return (_jsxs("div", { className: "bg-white rounded-lg shadow p-6 mb-4", children: [_jsxs("div", { className: "flex justify-between items-start mb-4", children: [_jsxs("div", { className: "flex items-center gap-4", children: [author?.profilePicture && (_jsx("img", { src: author.profilePicture, alt: author.displayName, className: "w-12 h-12 rounded-full object-cover" })), _jsxs("div", { children: [_jsx("h3", { className: "font-semibold text-lg", children: author?.displayName || 'Unknown' }), _jsxs("p", { className: "text-gray-500 text-sm", children: ["@", author?.username || 'unknown'] })] })] }), isAuthor && (_jsx("button", { onClick: handleDelete, disabled: loading, className: "text-red-500 hover:text-red-700 text-sm disabled:opacity-50", children: "Delete" }))] }), _jsx("p", { className: "text-gray-800 mb-4 break-words", children: post.content }), _jsxs("div", { className: "text-gray-500 text-sm mb-4", children: [new Date(post.createdAt).toLocaleDateString(), " ", new Date(post.createdAt).toLocaleTimeString()] }), _jsxs("div", { className: "flex gap-6 border-t pt-4", children: [_jsxs("button", { onClick: handleLike, disabled: loading || !currentUser, className: `flex items-center gap-2 text-sm font-semibold transition ${isLiked
                            ? 'text-red-500 hover:text-red-700'
                            : 'text-gray-500 hover:text-red-500'} disabled:opacity-50`, children: ["\u2764\uFE0F ", likeCount] }), _jsxs("button", { className: "flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-primary transition", children: ["\uD83D\uDCAC ", post.comments?.length || 0] }), _jsx("div", { className: "text-xs text-gray-400", children: post.visibility === 'public' ? '🌍 Public' : post.visibility === 'friends' ? '👥 Friends' : '🔒 Private' })] })] }));
};
