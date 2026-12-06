'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { GuidelinesModal } from './GuidelinesModal';

export function Footer() {
  const [isGuidelinesOpen, setIsGuidelinesOpen] = useState(false);

  // Allows any page (such as the Upload flow) to trigger the modal globally
  useEffect(() => {
    const handleOpenGuidelines = () => setIsGuidelinesOpen(true);
    window.addEventListener('open-guidelines-modal', handleOpenGuidelines);
    return () => window.removeEventListener('open-guidelines-modal', handleOpenGuidelines);
  }, []);

  return (
    <>
      <footer className="border-t border-zinc-900 bg-zinc-950 py-10 text-center text-sm text-zinc-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-zinc-300">
            <button
              type="button"
              onClick={() => setIsGuidelinesOpen(true)}
              className="min-h-[44px] px-2 inline-flex items-center hover:text-amber-400 transition cursor-pointer"
            >
              Community Guidelines
            </button>
            <span aria-hidden="true" className="text-zinc-600">•</span>
            <Link
              href="/about"
              className="min-h-[44px] px-2 inline-flex items-center hover:text-amber-400 transition"
            >
              About Platform
            </Link>
            <span aria-hidden="true" className="text-zinc-600">•</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-2 inline-flex items-center hover:text-amber-400 transition"
            >
              GitHub Repository
            </a>
          </div>
          <p className="text-zinc-400">
            © {new Date().getFullYear()} Photography Showcase Platform. Built with Next.js 16 for student creators.
          </p>
        </div>
      </footer>

      <GuidelinesModal
        isOpen={isGuidelinesOpen}
        onClose={() => setIsGuidelinesOpen(false)}
      />
    </>
  );
}
