import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, content, author } = body;

    if (!title || !content || !author) {
      return new NextResponse(
        JSON.stringify({ message: 'Missing required fields' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const filePath = path.join(process.cwd(), 'data', 'blog.json');
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const posts = JSON.parse(fileContent);

    const newPost = {
      slug: title.toLowerCase().replace(/\s/g, '-'),
      title,
      content,
      author,
      date: new Date().toISOString().split('T')[0],
    };

    posts.push(newPost);

    fs.writeFileSync(filePath, JSON.stringify(posts, null, 2));

    return new NextResponse(
      JSON.stringify({ message: 'Blog post created successfully', post: newPost }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error creating blog post:', error);
    return new NextResponse(
      JSON.stringify({ message: 'Internal Server Error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
