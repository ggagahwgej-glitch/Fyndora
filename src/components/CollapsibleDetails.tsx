'use client';

import React, { useState } from 'react';
import { Tag, ChevronDown, ChevronUp } from 'lucide-react';

interface CollapsibleDetailsProps {
  details: string;
}

export const CollapsibleDetails: React.FC<CollapsibleDetailsProps> = ({ details }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!details) return null;

  return (
    <div className="mt-4">
      <h3 className="text-xs font-bold text-brand-subtext uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
        <Tag className="w-3.5 h-3.5 text-lavender-500" />
        <span>Curator&apos;s Highlights &amp; Details</span>
      </h3>
      <div className="p-3.5 sm:p-4 rounded-2xl bg-brand-bg border border-brand-border/60">
        <p
          className={`text-sm text-brand-charcoal leading-relaxed whitespace-pre-line ${
            !isExpanded ? 'line-clamp-2' : ''
          }`}
        >
          {details}
        </p>
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-1.5 text-xs font-bold text-lavender-600 hover:text-lavender-800 transition-colors inline-flex items-center gap-1 cursor-pointer"
        >
          {isExpanded ? (
            <>
              <span>Show less</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </>
          ) : (
            <>
              <span>Read more</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
