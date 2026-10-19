import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FastForward} from 'lucide-react';

export const Typewriter = ({
  text = '',
  speedMs = 28,
  className = '',
  isMomTheme = true,
  onComplete,
}) => {
  const [displayedLength, setDisplayedLength] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      currentIndex += 2;
      if (currentIndex >= text.length) {
        setDisplayedLength(text.length);
        setIsCompleted(true);
        clearInterval(interval);
        onComplete?.();
      } else {
        setDisplayedLength(currentIndex);
      }
    }, speedMs);

    return () => clearInterval(interval);
  }, [text, speedMs, onComplete]);

  const handleSkip = () => {
    setDisplayedLength(text.length);
    setIsCompleted(true);
    onComplete?.();
  };

  const visibleText = text.slice(0, displayedLength);

  return (
    <div className="relative">
      <div
        className={`whitespace-pre-line leading-relaxed text-gray-800 ${
          isMomTheme ? 'text-lg sm:text-xl font-normal' : 'text-base sm:text-lg font-normal'
        } ${className}`}
        style={{ letterSpacing: '0.015em' }}
      >
        {visibleText}
        {!isCompleted && (
          <span className="inline-block w-1.5 h-5 ml-1 bg-rose-500 animate-pulse align-middle" />
        )}
      </div>

      {!isCompleted && (
        <div className="mt-4 flex justify-end">
          <motion.button
            type="button"
            onClick={handleSkip}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 rounded-full px-3 py-1.5 transition-colors"
          >
            <FastForward className="h-3.5 w-3.5" />
            <span>Xem nhanh toàn bộ</span>
          </motion.button>
        </div>
      )}

      {isCompleted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4 flex items-center justify-center gap-1.5 text-xs font-medium text-rose-500/80"
        >
        </motion.div>
      )}
    </div>
  );
};
