import { promises as fs } from 'fs';
import path from 'path';
import Image from 'next/image';
import Link from 'next/link';

interface Post {
  slug: string;
  title: string;
  content: string;
  author: string;
  date: string;
}

interface PostPageProps {
  params: {
    slug: string;
  };
}

// Function to generate static params for all blog posts
export async function generateStaticParams() {
  const filePath = path.join(process.cwd(), 'data', 'blog.json');
  const fileContent = await fs.readFile(filePath, 'utf8');
  const posts: Post[] = JSON.parse(fileContent);

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

const PostPage = async ({ params }: PostPageProps) => {
  await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate network delay
  const resolvedParams = await params;
  const filePath = path.join(process.cwd(), 'data', 'blog.json');
  const fileContent = await fs.readFile(filePath, 'utf8');
  const posts: Post[] = JSON.parse(fileContent);
  const post = posts.find((p) => p.slug === resolvedParams.slug);

  if (!post) {
    return (
      <div className="py-10 md:py-20 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Post not found</h1>
      </div>
    );
  }

  return (
    <main className="bg-white text-gray-800 py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="mb-8">
          <Link href="/blog" className="text-blue-500 hover:underline">&larr; Back to Blog</Link>
        </div>
        <article>
          <header className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">{post.title}</h1>
            <p className="text-lg text-gray-600 text-center">By {post.author} on {post.date}</p>
          </header>
          <div className="flex justify-center mb-8">
            <Image 
              src="https://via.placeholder.com/800x400" 
              alt="Featured image placeholder" 
              className="rounded-lg shadow-lg"
              width={50}
              height={50}
            />
          </div>
          <div className="prose lg:prose-xl mx-auto">
            {post.content}
          </div>
        </article>
      </div>
    </main>
  );
};

export default PostPage;
