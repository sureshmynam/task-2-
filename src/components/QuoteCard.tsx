import { Check, Copy, RefreshCw, Share2 } from 'lucide-react';
import type { Quote } from '../data/quotes';

export function QuoteMarkIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 17h3l2-4V7H5v6h3l-2 4zm8 0h3l2-4V7h-6v6h3l-2 4z" />
    </svg>
  );
}

interface QuoteCardProps {
  quote: Quote;
  quoteIndex: number;
  totalQuotes: number;
  animationKey: number;
  copied: boolean;
  onNewQuote: () => void;
  onCopyQuote: () => void;
  onShareQuote: () => void;
}

export function QuoteCard({
  quote,
  quoteIndex,
  totalQuotes,
  animationKey,
  copied,
  onNewQuote,
  onCopyQuote,
  onShareQuote,
}: QuoteCardProps) {
  return (
    <article
      className="w-full bg-surface-container-lowest text-on-surface rounded-xl p-gutter-lg sm:p-card-pad shadow-quote-card flex flex-col gap-gutter-lg"
    >
      {/* Card Top Meta Row */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <QuoteMarkIcon className="w-[42px] h-[42px] text-primary opacity-80 select-none shrink-0" />
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span
            role="status"
            className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-sm">{quote.category}</span>
          </span>
          <span
            role="status"
            className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-surface-container text-on-surface-variant tabular-nums whitespace-nowrap shrink-0"
          >
            <span className="font-mono text-mono-sm">
              Quote #{quoteIndex + 1} of {totalQuotes}
            </span>
          </span>
        </div>
      </div>

      {/* Quote & Author Body */}
      <div key={animationKey} className="flex flex-col gap-gutter-lg quote-animate">
        <blockquote className="font-display text-display-lg-mobile sm:text-display-lg text-on-surface text-balance">
          {quote.text}
        </blockquote>
        <div className="w-16 h-1 bg-outline-variant rounded-full" aria-hidden="true" />
        <p className="font-body text-title-md text-on-surface-variant">
          — {quote.author}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="pt-gutter-sm border-t border-surface-container flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
        <button
          type="button"
          onClick={onNewQuote}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-lg py-gutter-sm rounded-md bg-primary text-on-primary shadow-md hover:bg-secondary active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-[color,background-color,transform] duration-150 ease-stitch cursor-pointer whitespace-nowrap shrink-0"
        >
          <RefreshCw className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
          <span className="font-label text-label-lg">New Quote</span>
        </button>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-gutter-sm w-full sm:w-auto">
          <button
            type="button"
            onClick={onCopyQuote}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm min-h-[44px] px-gutter-sm sm:px-gutter-lg py-gutter-sm rounded-md bg-surface-container-low text-on-secondary-container border border-outline-variant hover:bg-primary-container hover:border-primary active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-[color,background-color,border-color,transform] duration-150 ease-stitch cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? (
              <Check className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            )}
            <span className="font-label text-label-lg">
              {copied ? 'Copied!' : 'Copy Quote'}
            </span>
          </button>

          <button
            type="button"
            onClick={onShareQuote}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm min-h-[44px] px-gutter-sm sm:px-gutter-lg py-gutter-sm rounded-md bg-surface-container-low text-on-secondary-container border border-outline-variant hover:bg-primary-container hover:border-primary active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-[color,background-color,border-color,transform] duration-150 ease-stitch cursor-pointer whitespace-nowrap shrink-0"
          >
            <Share2 className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <span className="font-label text-label-lg">Share Quote</span>
          </button>
        </div>
      </div>
    </article>
  );
}
