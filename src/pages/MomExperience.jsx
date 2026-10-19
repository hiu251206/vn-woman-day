import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  PhoneCall,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { content } from '../data/content';
import { THEMES } from '../data/themes';
import { PetalCanvas } from '../components/PetalCanvas';
import { MusicToggle } from '../components/MusicToggle';
import { Envelope } from '../components/Envelope';
import { Typewriter } from '../components/Typewriter';
import { LoveTree } from '../components/LoveTree';
import { PhotoStack } from '../components/PhotoStack';
import { LoveVouchers } from '../components/LoveVouchers';
import { triggerHugConfetti } from '../components/Confetti';

export const MomExperience = ({ onGoHome }) => {
  const theme = THEMES.me;
  const data = content.me;

  // Scenes:
  // 1: Envelope opening
  // 2: Letter reading (Typewriter with Replay & Skip)
  // 3: Love Tree (Blooming branches)
  // 4: Memory Box (PhotoStack with flip back memory)
  // 5: Vouchers (Stamp unlock)
  // 6: Final Closing + Hug + Send message back
  const [currentScene, setCurrentScene] = useState(1);
  const [typewriterKey, setTypewriterKey] = useState(0);
  const [hasHugged, setHasHugged] = useState(false);

  const scenes = [
    { id: 1, name: 'Phong thư' },
    { id: 2, name: 'Thư tay' },
    { id: 3, name: 'Cây yêu thương' },
    { id: 4, name: 'Hộp ký ức' },
    { id: 5, name: 'Phiếu quà tặng' },
    { id: 6, name: 'Cái ôm & Lời kết' },
  ];

  const currentIdx = scenes.findIndex((s) => s.id === currentScene);

  const handleNext = () => {
    if (currentIdx < scenes.length - 1) {
      setCurrentScene(scenes[currentIdx + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentScene(scenes[currentIdx - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleHug = () => {
    triggerHugConfetti('petals');
    setHasHugged(true);
  };

  // Pre-formatted Zalo and SMS urls
  const zaloUrl = `https://zalo.me/${data.lienHe.zalo}`;
  const encodedMsg = encodeURIComponent(data.lienHe.loiNhanSan);
  const smsUrl = `sms:${data.lienHe.sms}?body=${encodedMsg}`;

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden flex flex-col justify-between bg-gradient-to-br from-amber-50 via-rose-50 to-pink-100 text-gray-900">
      {/* Falling Flower Petals */}
      <PetalCanvas type="petals" density={28} />

      {/* Floating Top Nav */}
      <header className="relative z-30 w-full max-w-4xl mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white shadow-md shadow-rose-200">
            <Heart className="h-4 w-4 fill-white" />
          </div>
          <span className="text-xs sm:text-sm font-bold text-rose-900 tracking-tight">
            20/10 – Dành Tặng Mẹ Yêu
          </span>
        </div>

        {/* Scene progress dots (Scene 2+) */}
        {currentScene > 1 && (
          <div className="flex items-center gap-2 bg-white/85 border border-rose-200/60 rounded-full px-3.5 py-1.5 shadow-sm">
            {scenes.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrentScene(s.id)}
                className={`transition-all rounded-full ${
                  s.id === currentScene
                    ? 'w-6 h-2.5 bg-rose-500'
                    : 'w-2.5 h-2.5 bg-rose-200 hover:bg-rose-300'
                }`}
                title={s.name}
                aria-label={`Chuyển đến: ${s.name}`}
              />
            ))}
          </div>
        )}

        <MusicToggle />
      </header>

      {/* Main Experience Content */}
      <main className="relative z-20 w-full max-w-2xl mx-auto px-4 py-4 sm:py-8 flex-1 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {/* CẢNH 1: Phong thư sáp mở đầu */}
          {currentScene === 1 && (
            <motion.div
              key="mom-scene-1"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.45 }}
              className="w-full flex justify-center"
            >
              <Envelope
                theme={theme}
                recipientName={data.nguoiNhan}
                senderName={data.nguoiGui}
                onOpened={() => setCurrentScene(2)}
              />
            </motion.div>
          )}

          {/* CẢNH 2: Bức thư tay (Typewriter + Đọc lại + Bỏ qua) */}
          {currentScene === 2 && (
            <motion.div
              key="mom-scene-2"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
              className="w-full"
            >
              <div className="rounded-3xl bg-white/94 backdrop-blur-md p-6 sm:p-10 border border-rose-200/80 shadow-2xl relative">
                <div className="text-center mb-6">
                  <span className="text-4xl">🌸</span>
                  <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold font-serif-title text-gray-900">
                    Bức Thư Gửi Riêng Cho {data.nguoiNhan}
                  </h2>
                  <div className="w-16 h-0.5 bg-rose-300 mx-auto mt-2" />
                </div>

                {/* Letter Body */}
                <div className="py-2 min-h-[220px]">
                  <Typewriter
                    key={typewriterKey}
                    text={data.thu}
                    isMomTheme={true}
                    speedMs={26}
                  />
                </div>

                {/* Replay action */}
                <div className="mt-4 flex items-center justify-between border-t border-rose-100 pt-4">
                  <div className="text">
                    <p className="text-xs text-gray-500">Người viết bức thư,</p>
                    <p className="text-xl sm:text-2xl font-bold font-handwriting text-rose-700">
                      {data.nguoiGui}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* CẢNH 3: Cây Yêu Thương (SVG branches + blooming flower buds) */}
          {currentScene === 3 && (
            <motion.div
              key="mom-scene-3"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
              className="w-full flex justify-center"
            >
              <LoveTree dieuBietOn={data.dieuBietOn} nguoiNhan={data.nguoiNhan} />
            </motion.div>
          )}

          {/* CẢNH 4: Hộp ký ức (PhotoStack với lật xem kỷ niệm phía sau) */}
          {currentScene === 4 && (
            <motion.div
              key="mom-scene-4"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
              className="w-full flex justify-center"
            >
              <PhotoStack
                photos={data.anh}
                nguoiNhan={data.nguoiNhan}
                supportFlipMemory={true}
              />
            </motion.div>
          )}

          {/* CẢNH 5: Voucher yêu thương (Phiếu quà tặng chạm đóng dấu) */}
          {currentScene === 5 && (
            <motion.div
              key="mom-scene-5"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
              className="w-full flex justify-center"
            >
              <LoveVouchers vouchers={data.voucher} nguoiGui={data.nguoiGui} />
            </motion.div>
          )}

          {/* CẢNH 6: Lời kết + Cái ôm + Nút Nhắn cho con */}
          {currentScene === 6 && (
            <motion.div
              key="mom-scene-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.45 }}
              className="w-full max-w-lg text-center"
            >
              <div className="rounded-3xl bg-white/94 backdrop-blur-md p-6 sm:p-10 border border-rose-200/80 shadow-2xl flex flex-col items-center">
                <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-rose-200 mb-4 animate-bounce">
                  <Heart className="h-10 w-10 fill-white" />
                </div>

                <h3 className="text-3xl sm:text-4xl font-bold font-serif-title text-gray-900">
                  Con Yêu Mẹ Rất Nhiều!
                </h3>

                <p className="mt-3 text-base sm:text-lg text-gray-700 max-w-md mx-auto leading-relaxed">
                  {data.loiKet}
                </p>

                {/* Hug Button */}
                <motion.button
                  type="button"
                  onClick={handleHug}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-600 to-amber-500 px-8 py-4 text-base sm:text-lg font-bold text-white shadow-xl shadow-rose-300 hover:shadow-rose-400 transition-all min-h-[52px]"
                >
                  <Heart className="h-6 w-6 fill-white animate-pulse" />
                  <span>Gửi lại một cái ôm thật chặt 🤗</span>
                </motion.button>

                {hasHugged && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 w-full p-4 rounded-2xl bg-rose-50 border border-rose-200 text-center"
                  >
                    <p className="text-sm font-semibold text-rose-800 flex items-center justify-center gap-1.5 mb-3">
                      <Sparkles className="h-4 w-4 text-amber-500" />
                      <span>Đã gửi trao muôn ngàn đóa hoa và cái ôm ấm áp!</span>
                    </p>

                    <p className="text-xs text-gray-600 mb-3">
                      Mẹ bấm vào nút bên dưới để nhắn tin lại cho con ngay nhé:
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
                      <a
                        href={zaloUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-all active:scale-95 min-h-[48px]"
                      >
                        <MessageCircle className="h-5 w-5" />
                        <span>Nhắn qua Zalo cho con</span>
                      </a>
                    </div>
                  </motion.div>
                )}

                {/* Footer sign-off */}
                <div className="mt-8 pt-4 border-t border-gray-100 w-full text-center">
                  <p className="text-xs text-gray-400">Mãi là đứa con hiếu thảo của Mẹ,</p>
                  <p className="text-2xl font-bold text-rose-700 font-handwriting mt-1">
                    {data.nguoiGui}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Bottom Nav (Scenes 2 to 6) */}
      {currentScene > 1 && (
        <footer className="relative z-30 w-full max-w-md mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handlePrev}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-white/90 border border-rose-200 py-3.5 px-4 text-sm font-semibold text-gray-700 shadow-sm hover:bg-white active:scale-95 transition-all min-h-[48px]"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Quay lại</span>
          </button>

          {currentIdx < scenes.length - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 py-3.5 px-4 text-sm font-semibold text-white shadow-md shadow-rose-200 hover:shadow-rose-300 active:scale-95 transition-all min-h-[48px]"
            >
              <span>Xem tiếp nhé mẹ</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setCurrentScene(1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-white/90 border border-rose-200 py-3.5 px-4 text-sm font-semibold text-rose-700 shadow-sm hover:bg-white active:scale-95 transition-all min-h-[48px]"
            >
              <span>Xem lại từ đầu</span>
            </button>
          )}
        </footer>
      )}
    </div>
  );
};
