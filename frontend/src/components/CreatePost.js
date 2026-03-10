import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import api from '@/services/api';
export const CreatePost = ({ authorId, onPostCreated }) => {
    const [content, setContent] = useState('');
    const [visibility, setVisibility] = useState('public');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim()) {
            setError('Post content is required');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const response = await api.createPost(authorId, {
                content,
                visibility,
            });
            if (response.data) {
                setContent('');
                setVisibility('public');
                onPostCreated(response.data);
            }
        }
        catch (err) {
            setError('Failed to create post');
            console.error(err);
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("div", { className: "bg-white rounded-lg shadow p-6 mb-6", children: [_jsx("h2", { className: "text-xl font-semibold mb-4", children: "Create a Post" }), _jsxs("form", { onSubmit: handleSubmit, children: [_jsx("textarea", { value: content, onChange: (e) => setContent(e.target.value), placeholder: "What's on your mind?", className: "w-full p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary mb-4", rows: 4, disabled: loading }), _jsxs("div", { className: "flex justify-between items-center", children: [_jsxs("select", { value: visibility, onChange: (e) => setVisibility(e.target.value), className: "px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary", disabled: loading, children: [_jsx("option", { value: "public", children: "Public" }), _jsx("option", { value: "friends", children: "Friends Only" }), _jsx("option", { value: "private", children: "Private" })] }), _jsx("button", { type: "submit", disabled: loading, className: "px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50", children: loading ? 'Posting...' : 'Post' })] }), error && _jsx("div", { className: "text-red-500 text-sm mt-2", children: error })] })] }));
};
