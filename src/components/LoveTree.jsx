import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, X } from 'lucide-react';
import { triggerHugConfetti } from './Confetti';

export const LoveTree = ({ dieuBietOn = [], nguoiNhan = 'Mẹ' }) => {
  const [bloomedIndices, setBloomedIndices] = useState(() => {
    try {
      const saved = localStorage.getItem('vn_2010_mom_bloomed');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('vn_2010_mom_bloomed', JSON.stringify(bloomedIndices));
    } catch {
      // ignore
    }
  }, [bloomedIndices]);

  const handleBloomBud = (index) => {
    if (!bloomedIndices.includes(index)) {
      const nextBloomed = [...bloomedIndices, index];
      setBloomedIndices(nextBloomed);

      if (nextBloomed.length === dieuBietOn.length && dieuBietOn.length > 0) {
        triggerHugConfetti('petals');
      }
    }

    setActiveItem({
      index,
      text: dieuBietOn[index],
    });
  };

  const handleBloomAll = () => {
    const all = dieuBietOn.map((_, i) => i);
    setBloomedIndices(all);
    triggerHugConfetti('petals');
  };

  // Pre-calculated aesthetic positions for 8 buds on the tree branches
  const budPositions = [
    { x: 30, y: 38 },
    { x: 50, y: 22 },
    { x: 70, y: 36 },
    { x: 22, y: 55 },
    { x: 78, y: 52 },
    { x: 38, y: 48 },
    { x: 62, y: 48 },
    { x: 50, y: 62 },
  ];

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center">
      {/* Header prompt for Mom */}
      <div className="text-center mb-4">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          <span>Cây Yêu Thương • {bloomedIndices.length}/{dieuBietOn.length} đóa hoa đã nở</span>
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold font-serif-title text-gray-900 mt-2">
          Những Đóa Hoa Biết Ơn {nguoiNhan}
        </h3>
        <p className="text-sm text-gray-600 mt-1 max-w-md mx-auto">
          Mẹ chạm vào từng nụ hoa trên cành cây để mở ra những điều con luôn biết ơn và trân quý mẹ nhé!
        </p>
      </div>

      {/* Interactive SVG Tree Area */}
      <div className="relative w-full aspect-square max-w-[380px] sm:max-w-[420px] rounded-3xl bg-gradient-to-b from-amber-50/80 via-rose-50/60 to-pink-100/60 p-4 border border-rose-200/80 shadow-xl overflow-hidden select-none">
        <div className="absolute inset-0 bg-radial from-rose-200/40 via-transparent to-transparent pointer-events-none" />

        {/* Tree SVG Trunk and Branches */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full filter drop-shadow-sm pointer-events-none"
        >
          <path
            d="M50 95 C48 80, 46 65, 50 55 C54 65, 52 80, 50 95 Z"
            fill="#854d0e"
            opacity="0.85"
          />
          <path
            d="M50 58 C45 48, 32 45, 22 55 M50 54 C55 45, 68 45, 78 52 M50 48 C42 38, 35 38, 30 38 M50 46 C58 38, 65 38, 70 36 M50 40 C48 30, 49 26, 50 22 M48 52 C44 48, 39 48, 38 48 M52 52 C56 48, 61 48, 62 48 M50 65 C48 63, 50 62, 50 62"
            stroke="#9a3412"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />
          <circle cx="32" cy="36" r="2.5" fill="#84cc16" opacity="0.6" />
          <circle cx="68" cy="34" r="2.5" fill="#84cc16" opacity="0.6" />
          <circle cx="24" cy="53" r="2.5" fill="#84cc16" opacity="0.6" />
          <circle cx="76" cy="50" r="2.5" fill="#84cc16" opacity="0.6" />
          <circle cx="50" cy="20" r="2.5" fill="#84cc16" opacity="0.6" />
        </svg>

        {/* Interactive Buds / Flowers */}
        {dieuBietOn.map((item, idx) => {
          const isBloomed = bloomedIndices.includes(idx);
          const pos = budPositions[idx % budPositions.length];

          return (
            <motion.button
              key={idx}
              type="button"
              onClick={() => handleBloomBud(idx)}
              whileHover={{ scale: 1.25 }}
              whileTap={{ scale: 0.95 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center justify-center focus:outline-none"
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              aria-label={`Hoa số ${idx + 1}: ${isBloomed ? 'Đã nở' : 'Chạm để nở'}`}
            >
              {isBloomed ? (
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-gradient-to-tr from-rose-500 via-pink-400 to-amber-300 shadow-md flex items-center justify-center text-white border-2 border-white"
                  >
                    <span className="text-lg">🌸</span>
                  </motion.div>
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-emerald-500 rounded-full border border-white flex items-center justify-center text-[10px] text-white font-bold">
                    ✓
                  </span>
                </div>
              ) : (
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 2, delay: idx * 0.25 }}
                  className="h-9 w-9 rounded-full bg-gradient-to-br from-rose-200 to-pink-300 shadow-sm border-2 border-white flex items-center justify-center cursor-pointer group hover:border-rose-400"
                >
                  <span className="text-sm">🌱</span>
                </motion.div>
              )}
              <span className="text-[10px] font-bold text-rose-900 bg-white/80 rounded-full px-1.5 py-0.2 mt-0.5 shadow-2xs">
                #{idx + 1}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Control Buttons below tree */}
      <div className="mt-4 flex items-center gap-3">
        {bloomedIndices.length < dieuBietOn.length && (
          <button
            type="button"
            onClick={handleBloomAll}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/90 border border-rose-200 text-xs font-semibold text-rose-700 shadow-sm hover:bg-rose-50 transition-all"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            <span>Nở rộ tất cả nụ hoa 🌸</span>
          </button>
        )}
      </div>

      {/* Modal Popup */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-rose-200 text-center"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Đóng"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="h-14 w-14 rounded-full bg-rose-100 mx-auto flex items-center justify-center text-rose-600 mb-3 shadow-inner">
                <span className="text-3xl">🌸</span>
              </div>

              <span className="text-xs font-semibold uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
                Điều con luôn nhớ ơn #{activeItem.index + 1}
              </span>

              <p className="mt-4 text-lg sm:text-xl font-medium text-gray-800 leading-relaxed font-serif-title">
                "{activeItem.text}"
              </p>

              <div className="mt-6 pt-4 border-t border-rose-100 flex items-center justify-center gap-1.5 text-xs font-semibold text-rose-700">
                <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
                <span>Mãi mãi yêu và kính trọng Mẹ</span>
              </div>

              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="mt-5 w-full py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold text-sm shadow-md shadow-rose-200 hover:shadow-rose-300 transition-all"
              >
                Đóng lại
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
