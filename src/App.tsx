/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { QuoteCard, QuoteMarkIcon } from './components/QuoteCard';
import { Toast } from './components/Toast';
import { QUOTES } from './data/quotes';

function createShuffledOrder(count: number, excludeFirst?: number): number[] {
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (excludeFirst !== undefined && order.length > 1 && order[0] === excludeFirst) {
    const swapIdx = 1 + Math.floor(Math.random() * (order.length - 1));
    [order[0], order[swapIdx]] = [order[swapIdx], order[0]];
  }
  return order;
}

function fallbackCopy(text: string): boolean {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let success = false;
  try {
    success = document.execCommand('copy');
  } catch {
    success = false;
  }
  document.body.removeChild(textarea);
  return success;
}

async function copyTextToClipboard(text: string): Promise<void> {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      fallbackCopy(text);
      return;
    }
  }
  fallbackCopy(text);
}

export default function App() {
  const [initialState] = useState(() => {
    const order = createShuffledOrder(QUOTES.length);
    return {
      currentIndex: order[0],
      remaining: order.slice(1),
    };
  });

  const [currentIndex, setCurrentIndex] = useState<number>(initialState.currentIndex);
  const [animationKey, setAnimationKey] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const deckRef = useRef<number[]>(initialState.remaining);
  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const currentQuote = QUOTES[currentIndex];

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3000);
  }, []);

  const dismissToast = useCallback(() => {
    setToastMessage(null);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
  }, []);

  const handleNewQuote = useCallback(() => {
    if (deckRef.current.length === 0) {
      deckRef.current = createShuffledOrder(QUOTES.length, currentIndex);
    }
    const nextIndex = deckRef.current.shift()!;
    setCurrentIndex(nextIndex);
    setAnimationKey((prev) => prev + 1);
  }, [currentIndex]);

  const handleCopyQuote = useCallback(async () => {
    const formatted = `"${currentQuote.text}" — ${currentQuote.author}`;
    await copyTextToClipboard(formatted);
    setCopied(true);
    showToast('Quote copied to clipboard!');
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  }, [currentQuote, showToast]);

  const handleShareQuote = useCallback(async () => {
    const formatted = `"${currentQuote.text}" — ${currentQuote.author}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Quote of the Day',
          text: formatted,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }
    await copyTextToClipboard(formatted);
    showToast('Quote copied for sharing!');
  }, [currentQuote, showToast]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === 'ArrowRight') {
        handleNewQuote();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNewQuote]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-lavender-start via-lavender-mid to-lavender-end text-on-surface font-body antialiased selection:bg-primary-container selection:text-on-primary-container flex flex-col justify-between items-center px-page-margin py-gutter-xl sm:py-section">
      {/* Header */}
      <header className="w-full max-w-2xl flex flex-col items-center text-center gap-gutter-sm">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-primary text-on-primary shadow-header-mark">
          <QuoteMarkIcon className="w-[30px] h-[30px]" />
        </div>
        <div className="flex flex-col items-center gap-gutter-xs">
          <h1 className="font-headline text-headline-md text-on-surface tracking-tight">
            Quote of the Day
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            A little inspiration goes a long way.
          </p>
        </div>
      </header>

      {/* Main Centered Quote Card */}
      <main className="w-full max-w-2xl my-gutter-xl flex flex-col items-center gap-gutter-lg">
        <QuoteCard
          quote={currentQuote}
          quoteIndex={currentIndex}
          totalQuotes={QUOTES.length}
          animationKey={animationKey}
          copied={copied}
          onNewQuote={handleNewQuote}
          onCopyQuote={handleCopyQuote}
          onShareQuote={handleShareQuote}
        />

        {/* Daily Inspirational Message */}
        <div className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-surface-container-lowest/80 border border-outline-variant/60 shadow-sm">
          <Sparkles className="w-[18px] h-[18px] text-primary shrink-0" aria-hidden="true" />
          <p className="font-body text-body-md text-on-surface-variant">
            Every day is a new opportunity.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-2xl text-center">
        <p className="font-body text-body-md text-on-surface-variant">
          Made with ❤️ for daily inspiration.
        </p>
      </footer>

      {/* Confirmation Toast */}
      <Toast message={toastMessage} onDismiss={dismissToast} />
    </div>
  );
}
