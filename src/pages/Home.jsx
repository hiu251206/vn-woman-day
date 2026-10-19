import { motion } from 'framer-motion';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { PetalCanvas } from '../components/PetalCanvas';
import { MusicToggle } from '../components/MusicToggle';
import { THEMES } from '../data/themes';

export const Home = ({ onNavigate }) => {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden bg-gradient-to-b from-[#fff7f5] via-[#fff2f4] to-[#fef6f5]">
      {/* Gentle Falling Petals Background */}
      <PetalCanvas type="petals" density={24} />

      {/* Top Navbar */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-4 py-4 sm:py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white shadow-md shadow-rose-200">
            <Heart className="h-5 w-5 fill-white" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
              20/10 – Gửi Yêu Thương
            </h1>
            <p className="text-[11px] text-gray-500 font-medium">Ngày Phụ Nữ Việt Nam</p>
          </div>
        </div>

        {/* Music Toggle */}
        <MusicToggle />
      </header>

      {/* Hero Section */}
      <main className="relative z-10 w-full max-w-4xl mx-auto px-4 py-6 sm:py-10 flex flex-col items-center text-center">

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 font-serif-title tracking-tight leading-tight">
            20/10 – Gửi Yêu Thương
          </h2>

          <p className="mt-4 text-base sm:text-lg text-gray-700 leading-relaxed max-w-xl mx-auto">
            Website dành tặng riêng cho người phụ nữ tuyệt vời nhất. Hãy chạm vào cánh cổng bên dưới để khám phá những điều bất ngờ đong đầy yêu thương!
          </p>
        </motion.div>

        {/* Dedicated Entry Portal */}
        <div className="mt-10 sm:mt-14 w-full flex justify-center max-w-xl">
          {/* Cổng: Dành cho Mẹ */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate?.('/me')}
            className="w-full cursor-pointer group relative rounded-3xl p-7 sm:p-9 bg-gradient-to-br from-white via-rose-50/70 to-orange-50/50 border border-rose-200/90 shadow-xl shadow-rose-100/50 flex flex-col justify-between text-left transition-all duration-300 hover:border-rose-400"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onNavigate?.('/me');
            }}
            aria-label="Cánh cổng dành riêng cho Mẹ"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-rose-400/10 to-amber-400/10 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl sm:text-5xl filter drop-shadow">🌸</span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-200">
                  {THEMES.me.badge}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 font-serif-title group-hover:text-rose-700 transition-colors">
                Dành Cho Mẹ Yêu
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Những lời yêu thương, kỷ niệm ấm áp và những món quà chân thành nhất dành tặng mẹ.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-rose-100 flex items-center justify-between text-rose-600 font-semibold text-sm">
              <span>Chạm để vào không gian của Mẹ</span>
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1.5 transition-transform" />
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full py-6 text-center text-xs text-gray-500">
        <p className="flex items-center justify-center gap-1">
          Dành tặng ngày Phụ Nữ Việt Nam 20/10 với trọn vẹn yêu thương <Heart className="h-3 w-3 fill-rose-500 text-rose-500 inline" />
        </p>
      </footer>
    </div>
  );
};
