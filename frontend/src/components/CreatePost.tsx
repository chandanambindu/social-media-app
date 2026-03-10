import React, { useState } from 'react';
import { IPost } from '@/types';
import api from '@/services/api';

interface CreatePostProps {
  authorId: string;
  onPostCreated: (post: IPost) => void;
}

export const CreatePost: React.FC<CreatePostProps> = ({ authorId, onPostCreated }: CreatePostProps) => {
  const [content, setContent] = useState<string>('');
  const [visibility, setVisibility] = useState<string>('public');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
    } catch (err: any) {
      setError('Failed to create post');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-xl font-semibold mb-4">Create a Post</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setContent(e.target.value)}
          placeholder="What's on your mind?"
          className="w-full p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary mb-4"
          rows={4}
          disabled={loading}
        />

        <div className="flex justify-between items-center">
          <select
            value={visibility}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setVisibility(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={loading}
          >
            <option value="public">Public</option>
            <option value="friends">Friends Only</option>
            <option value="private">Private</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? 'Posting...' : 'Post'}
          </button>
        </div>

        {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
      </form>
    </div>
  );
};
