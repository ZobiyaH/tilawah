'use client';
import { useState } from 'react';
import { Heart, MessageSquare } from 'lucide-react';
import { FeedbackModal } from './FeedbackModal';
import SupportModal from '@/components/UI/SupportModal';

export function FeedbackButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  return (
    <>
      <div
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col items-end gap-1.5"
      >
        <button
          onClick={() => setIsSupportOpen(true)}
          className="flex items-center gap-1 rounded-l-lg bg-[#1e5e4a] px-2 py-1.5 text-[11px] font-semibold text-white shadow-md transition hover:bg-[#174e3d] border border-r-0 border-[#c8993c]/40"
          aria-label="Support Tilawah"
          title="Support Tilawah"
        >
          <Heart className="h-3 w-3 fill-white text-white" />
          <span>Support</span>
        </button>

        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-1 rounded-l-lg bg-[#1e5e4a] px-2 py-1.5 text-[11px] font-semibold text-white shadow-md transition hover:bg-[#174e3d] border border-r-0 border-[#c8993c]/40"
          aria-label="Give feedback"
          title="Give feedback"
        >
          <MessageSquare className="h-3 w-3 text-emerald-200" />
          <span>Feedback</span>
        </button>
      </div>

      {isOpen && (
        <FeedbackModal onClose={() => setIsOpen(false)} />
      )}
      <SupportModal isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} />
    </>
  );
}
