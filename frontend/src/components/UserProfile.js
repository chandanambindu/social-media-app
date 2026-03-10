import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import api from '@/services/api';
export const UserProfile = ({ userId, currentUser, onUserUpdated }) => {
    const [user, setUser] = useState(null);
    const [isFollowing, setIsFollowing] = useState(false);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        fetchUser();
    }, [userId]);
    useEffect(() => {
        if (user && currentUser) {
            const isFollowing = user.followers.some((f) => f.userId === currentUser._id);
            setIsFollowing(isFollowing);
        }
    }, [user, currentUser]);
    const fetchUser = async () => {
        try {
            const response = await api.getUser(userId);
            if (response.data) {
                setUser(response.data);
            }
        }
        catch (error) {
            console.error('Failed to fetch user:', error);
        }
    };
    const handleFollowToggle = async () => {
        if (!currentUser || !user || loading)
            return;
        setLoading(true);
        try {
            let response;
            if (isFollowing) {
                response = await api.unfollowUser(currentUser._id, user._id);
            }
            else {
                response = await api.followUser(currentUser._id, user._id);
            }
            if (response.data) {
                setUser(response.data);
                setIsFollowing(!isFollowing);
                onUserUpdated(response.data);
            }
        }
        catch (error) {
            console.error('Failed to toggle follow:', error);
        }
        finally {
            setLoading(false);
        }
    };
    if (!user) {
        return _jsx("div", { className: "text-center py-8", children: "Loading profile..." });
    }
    const isOwnProfile = currentUser && currentUser._id === user._id;
    return (_jsxs("div", { className: "bg-white rounded-lg shadow overflow-hidden", children: [_jsx("div", { className: "h-32 bg-gradient-to-r from-primary to-secondary" }), _jsxs("div", { className: "px-6 pb-6", children: [_jsxs("div", { className: "flex justify-between items-start -mt-16 mb-4", children: [_jsxs("div", { className: "flex items-end gap-4", children: [user.profilePicture && (_jsx("img", { src: user.profilePicture, alt: user.displayName, className: "w-32 h-32 rounded-full border-4 border-white object-cover" })), _jsxs("div", { className: "mb-2", children: [_jsx("h1", { className: "text-3xl font-bold", children: user.displayName }), _jsxs("p", { className: "text-gray-500", children: ["@", user.username] })] })] }), !isOwnProfile && currentUser && (_jsx("button", { onClick: handleFollowToggle, disabled: loading, className: `mt-4 px-6 py-2 rounded-lg font-semibold transition disabled:opacity-50 ${isFollowing
                                    ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                                    : 'bg-primary text-white hover:bg-blue-600'}`, children: loading ? 'Loading...' : isFollowing ? 'Following' : 'Follow' }))] }), user.bio && _jsx("p", { className: "text-gray-700 mb-4", children: user.bio }), _jsxs("div", { className: "flex gap-6 text-center", children: [_jsxs("div", { children: [_jsx("p", { className: "text-2xl font-bold", children: user.followers?.length || 0 }), _jsx("p", { className: "text-gray-500", children: "Followers" })] }), _jsxs("div", { children: [_jsx("p", { className: "text-2xl font-bold", children: user.following?.length || 0 }), _jsx("p", { className: "text-gray-500", children: "Following" })] })] })] })] }));
};
