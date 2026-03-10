import React, { useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { CreatePost } from '@/components/CreatePost';
import { PostCard } from '@/components/PostCard';
import { IPost, IUser } from '@/types';
import api from '@/services/api';

export const Feed: React.FC = () => {
  const { user } = useUser();
  const [posts, setPosts] = useState<IPost[]>([]);
  const [currentUser, setCurrentUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    if (!user) return;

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
      }

      // Fetch posts
      const postsResponse = await api.getAllPosts(page, 10);
      if (postsResponse.data) {
        setPosts(postsResponse.data);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = (newPost: IPost) => {
    setPosts([newPost, ...posts]);
  };

  const handlePostUpdated = (updatedPost: IPost) => {
    setPosts(posts.map((p) => (p._id === updatedPost._id ? updatedPost : p)));
  };

  const handlePostDeleted = (postId: string) => {
    setPosts(posts.filter((p) => p._id !== postId));
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto py-8">
        <div className="text-center">Loading feed...</div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      {currentUser && <CreatePost authorId={currentUser._id} onPostCreated={handlePostCreated} />}

      <div className="space-y-4">
        {posts.length > 0 ? (
          posts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              currentUser={currentUser}
              onPostUpdated={handlePostUpdated}
              onPostDeleted={handlePostDeleted}
            />
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            No posts yet. Start by creating one!
          </div>
        )}
      </div>

      {posts.length > 0 && (
        <div className="flex gap-4 justify-center mt-6">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-4 py-2">Page {page}</span>
          <button
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Feed;
