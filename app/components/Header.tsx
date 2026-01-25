'use client';

import { useSession, signIn, signOut } from 'next-auth/react';
import Link from 'next/link';
import { useState } from 'react';

const Header = () => {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-3xl font-bold text-blue-600">
          eCampuz
        </Link>
        <nav className="hidden md:flex space-x-6 items-center">
          <Link href="/" className="text-gray-600 hover:text-blue-600 transition duration-300">
            Home
          </Link>
          <Link href="/about" className="text-gray-600 hover:text-blue-600 transition duration-300">
            About
          </Link>
          <Link href="/services" className="text-gray-600 hover:text-blue-600 transition duration-300">
            Services
          </Link>
          <Link href="/teams" className="text-gray-600 hover:text-blue-600 transition duration-300">
            Teams
          </Link>
          <Link href="/blog" className="text-gray-600 hover:text-blue-600 transition duration-300">
            Blog
          </Link>
        </nav>
        <div className="hidden md:flex items-center space-x-4">
          {session ? (
            <div className="flex items-center space-x-4">
              <span className="text-gray-800">Welcome, {session.user?.name}</span>
              <button
                onClick={() => signOut()}
                className="bg-red-500 text-white font-bold py-2 px-4 rounded-full hover:bg-red-600 transition duration-300"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => signIn()}
              className="bg-blue-600 text-white font-bold py-2 px-4 rounded-full hover:bg-blue-700 transition duration-300"
            >
              Login
            </button>
          )}
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white">
          <nav className="flex flex-col items-center space-y-4 py-4">
            <Link href="/" className="text-gray-600 hover:text-blue-600 transition duration-300">
              Home
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-blue-600 transition duration-300">
              About
            </Link>
            <Link href="/services" className="text-gray-600 hover:text-blue-600 transition duration-300">
              Services
            </Link>
            <Link href="/teams" className="text-gray-600 hover:text-blue-600 transition duration-300">
              Teams
            </Link>
            <Link href="/blog" className="text-gray-600 hover:text-blue-600 transition duration-300">
              Blog
            </Link>
            {session ? (
              <div className="flex flex-col items-center space-y-4">
                <span className="text-gray-800">Welcome, {session.user?.name}</span>
                <button
                  onClick={() => signOut()}
                  className="bg-red-500 text-white font-bold py-2 px-4 rounded-full hover:bg-red-600 transition duration-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => signIn()}
                className="bg-blue-600 text-white font-bold py-2 px-4 rounded-full hover:bg-blue-700 transition duration-300"
              >
                Login
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
