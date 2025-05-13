import Link from 'next/link';
import React from 'react';

const Header = () => {
  return (
    <header className="bg-blue-600 text-white py-4 shadow">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Numerology App</h1>
        <nav className="space-x-4">
          <Link href="/allblog" className="hover:underline">Blogs</Link>
          <Link href="/registration" className="hover:underline">Register</Link>
          <Link href="/" className="hover:underline">Login</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
