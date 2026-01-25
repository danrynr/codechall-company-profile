import React from 'react';
import fs from 'fs';
import path from 'path';
import Link from 'next/link';

interface Post {
  slug: string;
  title: string;
  content: string;
  author: string;
  date: string;
}

const BlogListPage: React.FC = () => {
  const filePath = path.join(process.cwd(), 'data', 'blog.json');
  const fileContent = fs.readFileSync(filePath, 'utf8');
  const posts: Post[] = JSON.parse(fileContent);

  return (
    <div className="bg-white text-gray-800">
      <div className="py-10 md:py-20 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">eCampuz Blog</h1>
        <p className="text-lg md:text-xl text-gray-600">
          Stay updated with the latest news, trends, and insights on academic technology.
        </p>
        <Link href="/blog/create" className="inline-block mt-8 bg-blue-600 text-white font-bold py-2 px-4 md:py-3 md:px-6 rounded-full hover:bg-blue-700 transition duration-300">
          Create New Post
        </Link>
      </div>

      <div className="pb-10 md:pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div key={post.slug} className="bg-gray-100 p-8 rounded-lg shadow-lg">
              <h2 className="text-xl md:text-2xl font-bold mb-2">{post.title}</h2>
              <p className="text-gray-600 mb-4">By {post.author} on {post.date}</p>
              <p>{post.content.substring(0, 150)}...</p>
              <Link href={`/blog/${post.slug}`} className="text-blue-600 hover:underline mt-4 inline-block">
                Read More
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogListPage;