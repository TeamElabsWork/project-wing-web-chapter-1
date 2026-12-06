'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Camera,
  Plus,
  LogIn,
  X,
  FolderKanban,
  Settings,
  LogOut,
  ShieldCheck,
  Images,
} from 'lucide-react';
import type { NavbarUser } from './Navbar';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  user?: NavbarUser | null;
  portfolioHref: string;
  onSignOut: () => void;
  onOpenGuidelines: () => void;
}

export function MobileDrawer({
  isOpen,
  onClose,
  user,
  portfolioHref,
  onSignOut,
  onOpenGuidelines,
}: MobileDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const userInitial = user?.name?.charAt(0).toUpperCase() || 'U';

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';
    drawerRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop Blur & Dark Overlay */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-Over Drawer Panel */}
      <div
        ref={drawerRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-zinc-800 bg-zinc-950 shadow-2xl outline-none"
      >
        {/* Drawer Header */}
        <div className="flex h-16 items-center justify-between border-b border-zinc-800 px-4">
          <Link
            href="/"
            onClick={onClose}
            className="min-h-[44px] flex items-center space-x-2 text-lg font-bold text-white"
          >
            <div className="rounded-lg bg-amber-500/15 p-1.5 text-amber-400">
              <Camera className="h-5 w-5" />
            </div>
            <span>
              <span className="text-amber-400">Lens</span>Showcase
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-zinc-300 hover:bg-zinc-900 hover:text-white transition"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Authenticated User Summary */}
        {user && (
          <div className="flex items-center space-x-3 border-b border-zinc-800 bg-zinc-900/50 px-4 py-4">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name || 'User avatar'}
                className="h-10 w-10 rounded-full object-cover border border-zinc-700 shrink-0"
              />
            ) : (
              <div className="h-10 w-10 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-sm font-bold text-amber-300 shrink-0">
                {userInitial}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {user.name || 'Student Creator'}
              </p>
              {user.email && (
                <p className="truncate text-xs text-zinc-300">{user.email}</p>
              )}
            </div>
          </div>
        )}

        {/* Navigation Links (All >= 44px tap target) */}
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
          <Link
            href="/"
            onClick={onClose}
            className="min-h-[44px] flex items-center space-x-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-200 hover:bg-zinc-900 hover:text-white transition"
          >
            <Images className="h-5 w-5 text-zinc-400" />
            <span>Gallery</span>
          </Link>

          {user ? (
            <>
              <Link
                href="/upload"
                onClick={onClose}
                className="min-h-[44px] flex items-center space-x-3 rounded-lg bg-amber-500 px-3 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400 transition"
              >
                <Plus className="h-5 w-5 stroke-[2.5]" />
                <span>Upload Photograph</span>
              </Link>

              <Link
                href={portfolioHref}
                onClick={onClose}
                className="min-h-[44px] flex items-center space-x-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-200 hover:bg-zinc-900 hover:text-white transition"
              >
                <FolderKanban className="h-5 w-5 text-amber-400" />
                <span>My Portfolio</span>
              </Link>

              <Link
                href="/settings"
                onClick={onClose}
                className="min-h-[44px] flex items-center space-x-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-200 hover:bg-zinc-900 hover:text-white transition"
              >
                <Settings className="h-5 w-5 text-zinc-400" />
                <span>Settings</span>
              </Link>
            </>
          ) : (
            <div className="pt-2 space-y-2">
              <Link
                href="/login"
                onClick={onClose}
                className="min-h-[44px] flex items-center justify-center space-x-2 rounded-lg border border-zinc-800 px-3 py-2.5 text-sm font-medium text-zinc-200 hover:bg-zinc-900 hover:text-white transition"
              >
                <LogIn className="h-4 w-4" />
                <span>Sign In</span>
              </Link>

              <Link
                href="/register"
                onClick={onClose}
                className="min-h-[44px] flex items-center justify-center rounded-lg bg-amber-500 px-3 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400 transition"
              >
                Join Community
              </Link>
            </div>
          )}

          <div className="pt-2 border-t border-zinc-800/80">
            <button
              type="button"
              onClick={onOpenGuidelines}
              className="min-h-[44px] w-full flex items-center space-x-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-zinc-200 hover:bg-zinc-900 hover:text-white transition"
            >
              <ShieldCheck className="h-5 w-5 text-amber-400" />
              <span>Community Guidelines</span>
            </button>
          </div>
        </nav>

        {/* Bottom Sign Out Button */}
        {user && (
          <div className="border-t border-zinc-800 p-4">
            <button
              type="button"
              onClick={onSignOut}
              className="min-h-[44px] w-full flex items-center justify-center space-x-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-400 hover:bg-red-500/20 hover:text-red-300 transition"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
