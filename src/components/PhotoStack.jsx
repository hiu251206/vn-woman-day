import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Camera, Sparkles, RotateCw, Heart, Download } from 'lucide-react';

export const PhotoStack = ({
  photos = [],
  nguoiNhan = '',
  supportFlipMemory = true,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [imageErrorMap, setImageErrorMap] = useState({});

  if (!photos || photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white/75 rounded-2xl border border-rose-100 shadow-sm text-center">
        <div className="h-16 w-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-400 mb-3">
          <Camera className="h-8 w-8" />
        </div>
        <p className="font-semibold text-gray-700">Album kỷ niệm vô giá</p>
        <p className="text-sm text-gray-500 mt-1 max-w-xs">
          Những khoảnh khắc đẹp nhất cùng {nguoiNhan} luôn được khắc ghi vẹn nguyên trong trái tim!
        </p>
        <Heart className="h-5 w-5 text-rose-400 fill-rose-200 mt-3 animate-pulse" />
      </div>
    );
  }

  const currentPhoto = photos[currentIndex];
  const hasError = imageErrorMap[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleCardClick = () => {
    if (supportFlipMemory && currentPhoto?.kyNiem) {
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto select-none">
      {/* Title */}
      <div className="text-center mb-4">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-rose-100/90 text-rose-800">
          <Sparkles className="h-3.5 w-3.5 text-rose-500" />
          <span>Khoảnh khắc yêu thương ({currentIndex + 1}/{photos.length})</span>
        </span>
        {supportFlipMemory && currentPhoto?.kyNiem && (
          <p className="text-xs text-rose-600 mt-1 font-medium flex items-center justify-center gap-1">
            <RotateCw className="h-3 w-3" /> Chạm vào ảnh để xem dòng kỷ niệm phía sau
          </p>
        )}
      </div>

      {/* Polaroid Frame with 3D Flip */}
      <div
        onClick={handleCardClick}
        className="relative w-full aspect-[4/5] max-w-[310px] sm:max-w-[340px] perspective-1000 cursor-pointer"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            className="w-full h-full relative transform-style-3d transition-transform duration-500"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            {/* Front of Polaroid */}
            <div className="absolute inset-0 backface-hidden w-full h-full bg-white rounded-2xl shadow-xl p-3 pb-8 border border-gray-100 flex flex-col">
              {/* Washi tape decoration */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-amber-100/80 border border-amber-200/50 -rotate-1 rounded shadow-xs z-20" />

              {/* Image box with fallback */}
              <div className="relative w-full flex-1 rounded-xl overflow-hidden bg-rose-50/50 flex items-center justify-center border border-gray-100">
                {!hasError ? (
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.moTa || `Kỷ niệm ${currentIndex + 1}`}
                    onError={() => setImageErrorMap((prev) => ({ ...prev, [currentIndex]: true }))}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  /* Warm floral fallback illustration */
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-tr from-rose-100 via-pink-50 to-amber-50 text-center">
                    <span className="text-5xl mb-2">🌸</span>
                    <p className="text-xs font-semibold text-rose-800">
                      {currentPhoto.moTa || 'Khoảnh khắc yêu thương'}
                    </p>
                    <p className="text-[11px] text-gray-500 mt-1">
                      (Đặt ảnh vào {currentPhoto.src})
                    </p>
                  </div>
                )}
              </div>

              {/* Caption */}
              <div className="pt-3 text-center">
                <p className="font-handwriting text-xl text-gray-800">
                  {currentPhoto.moTa || currentPhoto.caption || `Khoảnh khắc #${currentIndex + 1}`}
                </p>
              </div>
            </div>

            {/* Back of Polaroid (Memory handwritten note) */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 w-full h-full bg-[#fffef5] rounded-2xl shadow-xl p-6 border-2 border-amber-200 flex flex-col justify-between text-center">
              <div className="h-10 w-10 rounded-full bg-amber-100 text-amber-700 mx-auto flex items-center justify-center mb-2">
                <Heart className="h-5 w-5 fill-rose-400 text-rose-500" />
              </div>

              <div className="my-auto">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-800 bg-amber-100/70 px-2.5 py-0.5 rounded-full">
                  Dòng Ký Ức #{currentIndex + 1}
                </span>
                <p className="font-handwriting text-xl sm:text-2xl text-gray-800 leading-relaxed mt-4 whitespace-pre-line">
                  "{currentPhoto.kyNiem || currentPhoto.caption || 'Kỷ niệm sẽ mãi được khắc ghi trong tim con.'}"
                </p>

                {/* Download button – only on the last photo */}
                {currentIndex === photos.length - 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const link = document.createElement('a');
                      link.href = currentPhoto.src;
                      link.download = currentPhoto.src.split('/').pop() || 'photo.jpg';
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
                    className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 text-white text-sm font-semibold shadow-lg shadow-rose-200 hover:shadow-rose-300 active:scale-95 transition-all"
                  >
                    <Download className="h-4 w-4" />
                    <span>Lưu ảnh về máy</span>
                  </button>
                )}
              </div>

              <div className="text-[11px] text-gray-400 italic">
                — Chạm vào để xem lại ảnh mặt trước —
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      {photos.length > 1 && (
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            type="button"
            onClick={handlePrev}
            className="h-10 w-10 rounded-full bg-white/90 border border-rose-200 shadow-md flex items-center justify-center text-rose-700 hover:bg-rose-50 active:scale-95 transition-all"
            aria-label="Xem ảnh trước"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-1.5">
            {photos.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setIsFlipped(false);
                  setCurrentIndex(idx);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? 'w-6 bg-rose-500' : 'w-2 bg-rose-200 hover:bg-rose-300'
                }`}
                aria-label={`Xem ảnh ${idx + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="h-10 w-10 rounded-full bg-white/90 border border-rose-200 shadow-md flex items-center justify-center text-rose-700 hover:bg-rose-50 active:scale-95 transition-all"
            aria-label="Xem ảnh kế tiếp"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
};
