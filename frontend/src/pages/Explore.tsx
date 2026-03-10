import React, { useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { UserProfile } from '@/components/UserProfile';
import { IUser } from '@/types';
import api from '@/services/api';

export const Explore: React.FC = () => {
  const { user } = useUser();
  const [currentUser, setCurrentUser] = useState<IUser | null>(null);
  const [users, setUsers] = useState<IUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    if (!user) return;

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
    } catch (error) {
      console.error('Failed to fetch explore data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleUserUpdated = (updatedUser: IUser) => {
    setCurrentUser(updatedUser);
    setUsers(users.map((u) => (u._id === updatedUser._id ? updatedUser : u)));
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <div className="text-center">Loading users...</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6">Explore Users</h1>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((exploreUser) => (
            <div key={exploreUser._id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center gap-4 mb-4">
                {exploreUser.profilePicture && (
                  <img
                    src={exploreUser.profilePicture}
                    alt={exploreUser.displayName}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                )}
                <div>
                  <h3 className="font-semibold text-lg">{exploreUser.displayName}</h3>
                  <p className="text-gray-500 text-sm">@{exploreUser.username}</p>
                </div>
              </div>

              {exploreUser.bio && <p className="text-gray-700 text-sm mb-4">{exploreUser.bio}</p>}

              <div className="flex gap-4 mb-4">
                <span className="text-sm text-gray-600">
                  {exploreUser.followers?.length || 0} followers
                </span>
                <span className="text-sm text-gray-600">
                  {exploreUser.following?.length || 0} following
                </span>
              </div>

              {currentUser && (
                <FollowButton
                  currentUser={currentUser}
                  targetUser={exploreUser}
                  onFollowChange={handleUserUpdated}
                />
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500 col-span-full">
            No users found
          </div>
        )}
      </div>
    </div>
  );
};

interface FollowButtonProps {
  currentUser: IUser;
  targetUser: IUser;
  onFollowChange: (user: IUser) => void;
}

const FollowButton: React.FC<FollowButtonProps> = ({ currentUser, targetUser, onFollowChange }) => {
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
      } else {
        response = await api.followUser(currentUser._id, targetUser._id);
      }

      if (response.data) {
        setIsFollowing(!isFollowing);
        onFollowChange(response.data);
      }
    } catch (error) {
      console.error('Failed to toggle follow:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`w-full py-2 rounded-lg font-semibold transition disabled:opacity-50 ${
        isFollowing
          ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          : 'bg-primary text-white hover:bg-blue-600'
      }`}
    >
      {loading ? 'Loading...' : isFollowing ? 'Following' : 'Follow'}
    </button>
  );
};

export default Explore;
