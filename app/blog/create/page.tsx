'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

const CreateBlogPage: React.FC = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState('');
  const router = useRouter();
  const { data: session, status: sessionStatus } = useSession();

  useEffect(() => {
    if (sessionStatus === 'unauthenticated') {
      router.push('/login');
    }
  }, [sessionStatus, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/blog/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, content, author: session?.user?.name }),
      });

      if (response.ok) {
        setStatus('success');
        router.push('/blog');
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  if (sessionStatus === 'loading') {
    return <p className="text-center py-20">Loading...</p>;
  }

  if (sessionStatus === 'unauthenticated') {
    return null;
  }

  return (
    <div className="bg-white text-gray-800">
      <div className="py-10 md:py-20">
        <h1 className="text-3xl md:text-5xl font-bold mb-8 text-center">Create a New Post</h1>
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-gray-50 p-6 md:p-8 rounded-lg shadow-md">
          <div className="mb-6">
            <label htmlFor="title" className="block text-gray-700 font-bold mb-2 text-lg">
              Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="shadow-sm appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="content" className="block text-gray-700 font-bold mb-2 text-lg">
              Content
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="shadow-sm appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-48"
              required
            />
          </div>
          <div className="flex items-center justify-center">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 md:py-3 md:px-6 rounded-full focus:outline-none focus:shadow-outline transition duration-300"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Submitting...' : 'Create Post'}
            </button>
          </div>
          {status === 'success' && <p className="text-green-500 mt-4 text-center">Post created successfully!</p>}
          {status === 'error' && <p className="text-red-500 mt-4 text-center">An error occurred. Please try again.</p>}
        </form>
      </div>
    </div>
  );
};

export default CreateBlogPage;