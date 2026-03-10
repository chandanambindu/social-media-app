import React, { useState, useEffect } from 'react';
import { IUser } from '@/types';
import api from '@/services/api';

interface UserProfileProps {
  userId: string;
  currentUser: IUser | null;
  onUserUpdated: (user: IUser) => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ userId, currentUser, onUserUpdated }) => {
  const [user, setUser] = useState<IUser | null>(null);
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
    } catch (error) {
      console.error('Failed to fetch user:', error);
    }
  };

  const handleFollowToggle = async () => {
    if (!currentUser || !user || loading) return;

    setLoading(true);
    try {
      let response;
      if (isFollowing) {
        response = await api.unfollowUser(currentUser._id, user._id);
      } else {
        response = await api.followUser(currentUser._id, user._id);
      }

      if (response.data) {
        setUser(response.data);
        setIsFollowing(!isFollowing);
        onUserUpdated(response.data);
      }
    } catch (error) {
      console.error('Failed to toggle follow:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <div className="text-center py-8">Loading profile...</div>;
  }

  const isOwnProfile = currentUser && currentUser._id === user._id;

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* Header Background */}
      <div className="h-32 bg-gradient-to-r from-primary to-secondary"></div>

      {/* Profile Info */}
      <div className="px-6 pb-6">
        <div className="flex justify-between items-start -mt-16 mb-4">
          <div className="flex items-end gap-4">
            {user.profilePicture && (
              <img
                src={user.profilePicture}
                alt={user.displayName}
                className="w-32 h-32 rounded-full border-4 border-white object-cover"
              />
            )}
            <div className="mb-2">
              <h1 className="text-3xl font-bold">{user.displayName}</h1>
              <p className="text-gray-500">@{user.username}</p>
            </div>
          </div>

          {!isOwnProfile && currentUser && (
            <button
              onClick={handleFollowToggle}
              disabled={loading}
              className={`mt-4 px-6 py-2 rounded-lg font-semibold transition disabled:opacity-50 ${
                isFollowing
                  ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  : 'bg-primary text-white hover:bg-blue-600'
              }`}
            >
              {loading ? 'Loading...' : isFollowing ? 'Following' : 'Follow'}
            </button>
          )}
        </div>

        {user.bio && <p className="text-gray-700 mb-4">{user.bio}</p>}

        {/* Stats */}
        <div className="flex gap-6 text-center">
          <div>
            <p className="text-2xl font-bold">{user.followers?.length || 0}</p>
            <p className="text-gray-500">Followers</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{user.following?.length || 0}</p>
            <p className="text-gray-500">Following</p>
          </div>
        </div>
      </div>
    </div>
  );
};
