'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  Camera,
  Plus,
  LogIn,
  Menu,
  FolderKanban,
  Settings,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { MobileDrawer } from './MobileDrawer';

export interface NavbarUser {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: string;
}

interface NavbarProps {
  user?: NavbarUser | null;
}

export function Navbar({ user }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const portfolioHref = user?.id ? `/users/${user.id}` : '/users/me';
  const userInitial = user?.name?.charAt(0).toUpperCase() || 'U';

  // Auto-close menus when navigating to a new route
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  // Close desktop dropdown on outside click or Escape key
  useEffect(() => {
    if (!dropdownOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen]);

  const handleSignOut = async () => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    await signOut({ callbackUrl: '/' });
  };

  const handleOpenGuidelines = () => {
    setMobileMenuOpen(false);
    window.dispatchEvent(new Event('open-guidelines-modal'));
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-zinc-800 bg-zinc-950/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand / Logo */}
          <Link
            href="/"
            className="min-h-[44px] flex items-center space-x-2 text-lg sm:text-xl font-bold tracking-tight text-white group"
          >
            <div className="rounded-lg bg-amber-500/15 p-2 text-amber-400 group-hover:bg-amber-500/25 transition">
              <Camera className="h-5 w-5" />
            </div>
            <span className="truncate">
              <span className="text-amber-400">Lens</span>Showcase
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-5" aria-label="Main Navigation">
            <Link
              href="/"
              className="min-h-[44px] px-3 inline-flex items-center text-sm font-medium text-zinc-200 hover:text-white transition"
            >
              Gallery
            </Link>

            {user ? (
              <>
                <Link
                  href="/upload"
                  className="min-h-[44px] inline-flex items-center space-x-1.5 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm hover:bg-amber-400 transition"
                >
                  <Plus className="h-4 w-4 stroke-[2.5]" />
                  <span>Upload</span>
                </Link>

                {/* User Avatar Dropdown Menu */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    className="min-h-[44px] flex items-center space-x-2.5 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-sm font-medium text-zinc-100 hover:border-zinc-700 hover:bg-zinc-900 transition"
                  >
                    {user.image ? (
                      <img
                        src={user.image}
                        alt={user.name || 'User avatar'}
                        className="h-7 w-7 rounded-full object-cover border border-zinc-700"
                      />
                    ) : (
                      <div className="h-7 w-7 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xs font-bold text-amber-300">
                        {userInitial}
                      </div>
                    )}
                    <span className="max-w-[120px] truncate">{user.name || 'Account'}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-zinc-400 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {dropdownOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 mt-2 w-60 origin-top-right rounded-xl border border-zinc-800 bg-zinc-900 p-1.5 shadow-2xl"
                    >
                      <div className="border-b border-zinc-800 px-3 py-2.5">
                        <p className="truncate text-sm font-semibold text-white">
                          {user.name || 'Student Creator'}
                        </p>
                        {user.email && (
                          <p className="truncate text-xs text-zinc-300 mt-0.5">{user.email}</p>
                        )}
                      </div>

                      <div className="py-1 space-y-0.5">
                        <Link
                          href={portfolioHref}
                          role="menuitem"
                          onClick={() => setDropdownOpen(false)}
                          className="min-h-[44px] flex items-center space-x-2.5 rounded-lg px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-800 hover:text-white transition"
                        >
                          <FolderKanban className="h-4 w-4 text-amber-400" />
                          <span>My Portfolio</span>
                        </Link>

                        <Link
                          href="/settings"
                          role="menuitem"
                          onClick={() => setDropdownOpen(false)}
                          className="min-h-[44px] flex items-center space-x-2.5 rounded-lg px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-800 hover:text-white transition"
                        >
                          <Settings className="h-4 w-4 text-zinc-400" />
                          <span>Settings</span>
                        </Link>
                      </div>

                      <div className="border-t border-zinc-800 pt-1">
                        <button
                          type="button"
                          role="menuitem"
                          onClick={handleSignOut}
                          className="min-h-[44px] w-full flex items-center space-x-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  href="/login"
                  className="min-h-[44px] inline-flex items-center space-x-1.5 rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-900 hover:text-white transition"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Sign In</span>
                </Link>
                <Link
                  href="/register"
                  className="min-h-[44px] inline-flex items-center rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-amber-400 transition"
                >
                  Join Community
                </Link>
              </div>
            )}
          </nav>

          {/* Mobile Hamburger Button (>= 44px tap target) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-zinc-200 hover:text-white hover:bg-zinc-900 transition"
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        user={user}
        portfolioHref={portfolioHref}
        onSignOut={handleSignOut}
        onOpenGuidelines={handleOpenGuidelines}
      />
    </>
  );
}
