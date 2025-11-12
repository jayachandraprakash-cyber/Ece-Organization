"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-cyber-cyan/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold font-orbitron">
              <span className="text-cyber-cyan">ECE</span>
              <span className="text-white"> EVENTS</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-300 hover:text-cyber-cyan transition-colors duration-300 font-rajdhani text-lg font-semibold tracking-wider"
            >
              HOME
            </Link>
            <Link
              href="/about"
              className="text-gray-300 hover:text-cyber-cyan transition-colors duration-300 font-rajdhani text-lg font-semibold tracking-wider"
            >
              ABOUT US
            </Link>
            <Link
              href="/"
              className="text-gray-300 hover:text-cyber-cyan transition-colors duration-300 font-rajdhani text-lg font-semibold tracking-wider"
            >
              COMPETITIONS
            </Link>
            <button className="bg-cyber-purple hover:bg-cyber-purple/80 text-white px-6 py-2 rounded-md font-rajdhani font-bold tracking-wider transition-all duration-300 border border-cyber-purple hover:shadow-lg hover:shadow-cyber-purple/50">
              SIGN IN
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-cyber-cyan focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black/95 border-t border-cyber-cyan/30">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="/"
              className="block px-3 py-2 text-gray-300 hover:text-cyber-cyan hover:bg-cyber-cyan/10 rounded-md font-rajdhani text-lg font-semibold tracking-wider"
              onClick={() => setIsOpen(false)}
            >
              HOME
            </Link>
            <Link
              href="/about"
              className="block px-3 py-2 text-gray-300 hover:text-cyber-cyan hover:bg-cyber-cyan/10 rounded-md font-rajdhani text-lg font-semibold tracking-wider"
              onClick={() => setIsOpen(false)}
            >
              ABOUT US
            </Link>
            <Link
              href="/"
              className="block px-3 py-2 text-gray-300 hover:text-cyber-cyan hover:bg-cyber-cyan/10 rounded-md font-rajdhani text-lg font-semibold tracking-wider"
              onClick={() => setIsOpen(false)}
            >
              COMPETITIONS
            </Link>
            <button className="w-full text-left px-3 py-2 bg-cyber-purple hover:bg-cyber-purple/80 text-white rounded-md font-rajdhani font-bold tracking-wider">
              SIGN IN
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
