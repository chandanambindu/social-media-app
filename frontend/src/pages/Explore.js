import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';
import api from '@/services/api';
export const Explore = () => {
    const { user } = useAuth();
    const [currentUser, setCurrentUser] = useState(null);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    useEffect(() => {
        fetchData();
    }, [user]);
    const fetchData = async () => {
        if (!user)
            return;
        setLoading(true);
        try {
            // Get or create current user
            const userResponse = await api.createOrUpdateUser({
                clerkId: user.id,
                email: user.primaryEmailAddress?.emailAddress || '',
                username: user.username || user.firstName || 'user',
                displayName: user.fullName || 'User',
                profilePicture: user.imageUrl,
            });
            if (userResponse.data) {
                setCurrentUser(userResponse.data);
            }
            // Fetch all users
            const allUsersResponse = await api.getAllUsers();
            if (allUsersResponse.data) {
                // Filter out current user
                const filtered = Array.isArray(allUsersResponse.data)
                    ? allUsersResponse.data.filter((u) => u._id !== userResponse.data?._id)
                    : [];
                setUsers(filtered);
            }
        }
        catch (error) {
            console.error('Failed to fetch explore data:', error);
        }
        finally {
            setLoading(false);
        }
    };
    const filteredUsers = users.filter((u) => u.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.username.toLowerCase().includes(searchTerm.toLowerCase()));
    const handleUserUpdated = (updatedUser) => {
        setCurrentUser(updatedUser);
        setUsers(users.map((u) => (u._id === updatedUser._id ? updatedUser : u)));
    };
    if (loading) {
        return (_jsx("div", { className: "max-w-4xl mx-auto py-8", children: _jsx("div", { className: "text-center", children: "Loading users..." }) }));
    }
    return (_jsxs("div", { className: "max-w-4xl mx-auto py-8 px-4", children: [_jsx("h1", { className: "text-3xl font-bold mb-6", children: "Explore Users" }), _jsx("div", { className: "mb-6", children: _jsx("input", { type: "text", placeholder: "Search users...", value: searchTerm, onChange: (e) => setSearchTerm(e.target.value), className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" }) }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: filteredUsers.length > 0 ? (filteredUsers.map((exploreUser) => (_jsxs("div", { className: "bg-white rounded-lg shadow p-6", children: [_jsxs("div", { className: "flex items-center gap-4 mb-4", children: [exploreUser.profilePicture && (_jsx("img", { src: exploreUser.profilePicture, alt: exploreUser.displayName, className: "w-16 h-16 rounded-full object-cover" })), _jsxs("div", { children: [_jsx("h3", { className: "font-semibold text-lg", children: exploreUser.displayName }), _jsxs("p", { className: "text-gray-500 text-sm", children: ["@", exploreUser.username] })] })] }), exploreUser.bio && _jsx("p", { className: "text-gray-700 text-sm mb-4", children: exploreUser.bio }), _jsxs("div", { className: "flex gap-4 mb-4", children: [_jsxs("span", { className: "text-sm text-gray-600", children: [exploreUser.followers?.length || 0, " followers"] }), _jsxs("span", { className: "text-sm text-gray-600", children: [exploreUser.following?.length || 0, " following"] })] }), currentUser && (_jsx(FollowButton, { currentUser: currentUser, targetUser: exploreUser, onFollowChange: handleUserUpdated }))] }, exploreUser._id)))) : (_jsx("div", { className: "text-center py-8 text-gray-500 col-span-full", children: "No users found" })) })] }));
};
const FollowButton = ({ currentUser, targetUser, onFollowChange }) => {
    const [isFollowing, setIsFollowing] = useState(false);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        setIsFollowing(targetUser.followers.some((f) => f.userId === currentUser._id));
    }, [targetUser, currentUser]);
    const handleClick = async () => {
        setLoading(true);
        try {
            let response;
            if (isFollowing) {
                response = await api.unfollowUser(currentUser._id, targetUser._id);
            }
            else {
                response = await api.followUser(currentUser._id, targetUser._id);
            }
            if (response.data) {
                setIsFollowing(!isFollowing);
                onFollowChange(response.data);
            }
        }
        catch (error) {
            console.error('Failed to toggle follow:', error);
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("button", { onClick: handleClick, disabled: loading, className: `w-full py-2 rounded-lg font-semibold transition disabled:opacity-50 ${isFollowing
            ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            : 'bg-primary text-white hover:bg-blue-600'}`, children: loading ? 'Loading...' : isFollowing ? 'Following' : 'Follow' }));
};
export default Explore;
