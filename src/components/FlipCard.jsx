import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, RotateCw } from 'lucide-react';

export const FlipCardGrid = ({ reasons = [], theme, recipientName = '' }) => {
  const [flippedCards, setFlippedCards] = useState({});
  const [allFlipped, setAllFlipped] = useState(false);

  const toggleCard = (index) => {
    setFlippedCards((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleToggleAll = () => {
    const nextState = !allFlipped;
    setAllFlipped(nextState);
    const newFlipped = {};
    reasons.forEach((_, idx) => {
      newFlipped[idx] = nextState;
    });
    setFlippedCards(newFlipped);
  };

  if (!reasons || reasons.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-4 px-1">
        <span className="text-xs sm:text-sm font-semibold text-rose-800">
          Có {reasons.length} điều đặc biệt dành riêng cho {recipientName}:
        </span>
        <button
          type="button"
          onClick={handleToggleAll}
          className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-800 bg-white/70 hover:bg-white rounded-full px-2.5 py-1 border border-rose-200/60 shadow-sm transition-all"
        >
          <RotateCw className="h-3 w-3" />
          <span>{allFlipped ? 'Úp lại' : 'Mở tất cả'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {reasons.map((reason, idx) => {
          const isFlipped = Boolean(flippedCards[idx]);
          return (
            <div
              key={idx}
              className="h-36 sm:h-40 perspective-1000 cursor-pointer select-none"
              onClick={() => toggleCard(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  toggleCard(idx);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Lật thẻ điều yêu thương số ${idx + 1}`}
            >
              <motion.div
                className="relative w-full h-full transform-style-3d transition-transform duration-500 rounded-2xl shadow-md border border-white/60"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
              >
                {/* Front Side */}
                <div
                  className="absolute inset-0 backface-hidden rounded-2xl p-4 flex flex-col items-center justify-center text-center bg-white/90 backdrop-blur-md"
                  style={{
                    border: `1.5px dashed ${theme.colors.cardBorder}`,
                  }}
                >
                  <div
                    className="h-10 w-10 rounded-full flex items-center justify-center mb-2 shadow-inner"
                    style={{ background: theme.colors.primaryLight }}
                  >
                    <Heart className="h-5 w-5" style={{ color: theme.colors.primary }} />
                  </div>
                  <span className={`text-sm sm:text-base font-bold text-gray-800 ${theme.titleFont}`}>
                    Điều yêu thương #{idx + 1}
                  </span>
                  <span className="mt-2 text-[11px] font-medium text-rose-500/80 flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Chạm để lật mở
                  </span>
                </div>

                {/* Back Side */}
                <div
                  className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl p-4 flex flex-col justify-center text-center bg-gradient-to-br from-white via-rose-50/70 to-pink-50 shadow-inner"
                  style={{
                    border: `1.5px solid ${theme.colors.cardBorder}`,
                  }}
                >
                  <p className="text-xs sm:text-sm font-medium text-gray-800 leading-snug line-clamp-4">
                    "{reason}"
                  </p>
                  <span className="mt-2 text-[10px] font-semibold text-rose-500">
                    ❤️ Mãi yêu thương
                  </span>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
