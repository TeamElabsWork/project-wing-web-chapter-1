'use client';

import React, { useEffect, useRef } from 'react';
import { ShieldCheck, X, Copyright, EyeOff, HeartHandshake, AlertTriangle } from 'lucide-react';

interface GuidelinesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GUIDELINES = [
  {
    code: 'a',
    title: 'Original Work Only',
    description: 'You must own copyright to all photographs uploaded.',
    icon: Copyright,
  },
  {
    code: 'b',
    title: 'No Inappropriate Content',
    description: 'Strictly no explicit, hateful, or harmful imagery.',
    icon: EyeOff,
  },
  {
    code: 'c',
    title: 'Respectful Community',
    description: 'Respect fellow student creators.',
    icon: HeartHandshake,
  },
  {
    code: 'd',
    title: 'Moderation Policy',
    description: 'Violating content will be removed immediately by administrators.',
    icon: AlertTriangle,
  },
];

export function GuidelinesModal({ isOpen, onClose }: GuidelinesModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement;
    document.body.style.overflow = 'hidden';

    // Focus the modal container on open
    modalRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      // Focus trap inside modal
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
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
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="guidelines-modal-title"
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl outline-none"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-amber-500/15 p-2.5 text-amber-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h2 id="guidelines-modal-title" className="text-lg font-bold text-white">
                Community Guidelines
              </h2>
              <p className="text-xs text-zinc-300">
                Standards for sharing photography on our platform
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Community Guidelines"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-zinc-300 hover:bg-zinc-800 hover:text-white transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Rules List */}
        <ul className="mt-5 space-y-3.5">
          {GUIDELINES.map(({ code, title, description, icon: Icon }) => (
            <li
              key={code}
              className="flex items-start gap-3.5 rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-3.5"
            >
              <div className="mt-0.5 rounded-lg bg-zinc-800 p-2 text-amber-400 shrink-0">
                <Icon className="h-4 w-4" />
              </div>
              <div className="text-sm">
                <p className="font-semibold text-white">
                  <span className="text-amber-400 mr-1.5">{code}.</span>
                  {title}
                </p>
                <p className="mt-0.5 text-zinc-300 leading-relaxed">{description}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* Footer Action */}
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-amber-400 transition"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
