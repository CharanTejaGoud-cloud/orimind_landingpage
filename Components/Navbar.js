"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-pink-500 text-transparent bg-clip-text"
        >
          OriMind
        </Link>

        <div className="hidden md:flex space-x-8 text-gray-300">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-gray-300">
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-black border-t border-gray-800 text-center py-4 space-y-2">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link><br />
          <Link href="/about" onClick={() => setOpen(false)}>About</Link><br />
          <Link href="/blog" onClick={() => setOpen(false)}>Blog</Link><br />
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
  );
}
