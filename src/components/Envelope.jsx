import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MailOpen } from 'lucide-react';

export const Envelope = ({
  theme,
  recipientName = 'Mẹ',
  senderName = 'Con',
  onOpened,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    setTimeout(() => {
      onOpened?.();
    }, 1200);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[460px] w-full max-w-md mx-auto px-4 py-6">
      {/* Decorative prompt */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/80 text-rose-700 shadow-sm border border-rose-200/50 backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          <span>Món quà 20/10 gửi riêng cho {recipientName}</span>
        </span>
        <h2 className={`mt-3 text-2xl sm:text-3xl font-bold text-gray-800 ${theme.titleFont}`}>
          Một bức thư tay đặc biệt
        </h2>
        <p className="mt-1 text-sm text-gray-600">
          Người gửi: <span className="font-semibold text-rose-600">{senderName}</span>
        </p>
      </motion.div>

      {/* Interactive Envelope Container */}
      <div
        className="relative w-full aspect-[4/3] max-w-[340px] cursor-pointer group perspective-1000 select-none"
        onClick={handleOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            handleOpen();
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={`Mở phong thư gửi ${recipientName}`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-rose-300/40 via-pink-400/30 to-amber-200/40 rounded-3xl blur-xl group-hover:scale-105 transition-transform duration-500" />

        <div
          className="relative h-full w-full rounded-2xl shadow-2xl overflow-hidden border border-white/60 flex items-center justify-center"
          style={{ background: theme.colors.envelopeOuter }}
        >
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, #fff 15%, transparent 20%)`,
              backgroundSize: '18px 18px',
            }}
          />

          <motion.div
            initial={{ y: 0 }}
            animate={isOpen ? { y: -120, scale: 1.05 } : { y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: 'easeInOut' }}
            className="absolute inset-x-5 top-4 bottom-4 rounded-xl bg-white shadow-xl flex flex-col items-center justify-center p-4 border border-rose-100 z-10"
          >
            <div className="text-center">
              <span className="text-3xl sm:text-4xl">{theme.icon}</span>
              <p className={`mt-2 text-sm sm:text-base font-semibold text-rose-800 ${theme.titleFont}`}>
                Gửi {recipientName}
              </p>
              <div className="w-12 h-0.5 bg-rose-200 mx-auto my-1.5" />
              <p className="text-[11px] text-gray-500 italic">20.10 - Ngày Phụ nữ Việt Nam</p>
            </div>
          </motion.div>

          {/* Flaps */}
          <div className="absolute inset-0 pointer-events-none z-20">
            <div
              className="absolute inset-y-0 left-0 w-1/2"
              style={{
                clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
                background: 'rgba(255, 255, 255, 0.15)',
              }}
            />
            <div
              className="absolute inset-y-0 right-0 w-1/2"
              style={{
                clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
                background: 'rgba(255, 255, 255, 0.22)',
              }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-1/2"
              style={{
                clipPath: 'polygon(0 100%, 50% 30%, 100% 100%)',
                background: 'rgba(255, 255, 255, 0.28)',
              }}
            />
          </div>

          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 origin-top z-30"
            initial={{ rotateX: 0 }}
            animate={isOpen ? { rotateX: 180, zIndex: 0 } : { rotateX: 0 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              background: theme.colors.envelopeFlap,
            }}
          />


        </div>
      </div>

      <motion.button
        type="button"
        onClick={handleOpen}
        disabled={isOpen}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-rose-300/50 hover:shadow-rose-400/60 transition-all min-h-[48px]"
      >
        <MailOpen className="h-5 w-5" />
        <span>{isOpen ? 'Đang mở phong thư...' : 'Chạm để mở phong thư'}</span>
      </motion.button>
    </div>
  );
};
