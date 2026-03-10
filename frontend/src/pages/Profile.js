import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { UserProfile } from '@/components/UserProfile';
import { PostCard } from '@/components/PostCard';
import api from '@/services/api';
export const Profile = () => {
    const { user } = useAuth();
    const [currentUser, setCurrentUser] = useState(null);
    const [userPosts, setUserPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        fetchData();
    }, [user]);
    const fetchData = async () => {
        if (!user)
            return;
        setLoading(true);
        try {
            // Get or create user
            const userResponse = await api.createOrUpdateUser({
                clerkId: user.id,
                email: user.primaryEmailAddress?.emailAddress || '',
                username: user.username || user.firstName || 'user',
                displayName: user.fullName || 'User',
                profilePicture: user.imageUrl,
            });
            if (userResponse.data) {
                setCurrentUser(userResponse.data);
                // Fetch user's posts
                const postsResponse = await api.getUserPosts(userResponse.data._id, 1, 10);
                if (postsResponse.data) {
                    setUserPosts(postsResponse.data);
                }
            }
        }
        catch (error) {
            console.error('Failed to fetch profile data:', error);
        }
        finally {
            setLoading(false);
        }
    };
    const handleUserUpdated = (updatedUser) => {
        setCurrentUser(updatedUser);
    };
    const handlePostDeleted = (postId) => {
        setUserPosts(userPosts.filter((p) => p._id !== postId));
    };
    const handlePostUpdated = (updatedPost) => {
        setUserPosts(userPosts.map((p) => (p._id === updatedPost._id ? updatedPost : p)));
    };
    if (loading || !currentUser) {
        return (_jsx("div", { className: "max-w-4xl mx-auto py-8", children: _jsx("div", { className: "text-center", children: "Loading profile..." }) }));
    }
    return (_jsxs("div", { className: "max-w-4xl mx-auto py-8 px-4", children: [_jsx(UserProfile, { userId: currentUser._id, currentUser: currentUser, onUserUpdated: handleUserUpdated }), _jsxs("div", { className: "mt-8", children: [_jsx("h2", { className: "text-2xl font-bold mb-6", children: "My Posts" }), userPosts.length > 0 ? (_jsx("div", { className: "space-y-4", children: userPosts.map((post) => (_jsx(PostCard, { post: post, currentUser: currentUser, onPostUpdated: handlePostUpdated, onPostDeleted: handlePostDeleted }, post._id))) })) : (_jsx("div", { className: "text-center py-8 text-gray-500", children: "No posts yet. Create your first post!" }))] })] }));
};
export default Profile;
