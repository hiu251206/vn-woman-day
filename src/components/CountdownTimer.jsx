import { useCountdown } from '../hooks/useCountdown';
import { Sparkles, Heart } from 'lucide-react';

export const CountdownTimer = () => {
  const { days, hours, minutes, seconds, isToday, isPassed, targetYear } = useCountdown();

  if (isToday) {
    return (
      <div className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 px-5 py-3 text-white shadow-lg shadow-rose-200 animate-pulse">
        <Heart className="h-5 w-5 fill-white" />
        <span className="font-semibold text-base md:text-lg tracking-wide">
          Hôm nay là 20/10 – Chúc mừng ngày Phụ nữ Việt Nam! 🌸
        </span>
      </div>
    );
  }

  if (isPassed && days === 0 && hours === 0 && minutes === 0 && seconds === 0) {
    return (
      <div className="inline-flex items-center gap-2 rounded-2xl bg-rose-100/90 border border-rose-300 px-4 py-2.5 text-rose-800 shadow-sm backdrop-blur-sm">
        <Sparkles className="h-4 w-4 text-rose-500" />
        <span className="font-medium text-sm md:text-base">
          Chúc mừng ngày Phụ nữ Việt Nam 20/10! 🌸
        </span>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col items-center">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-700/80 mb-2">
        <Sparkles className="h-3.5 w-3.5 text-rose-500" />
        <span>Đếm ngược đến 20/10 ({targetYear})</span>
      </div>

      <div className="grid grid-cols-4 gap-2 sm:gap-3 text-center">
        {[
          { label: 'Ngày', value: days },
          { label: 'Giờ', value: hours },
          { label: 'Phút', value: minutes },
          { label: 'Giây', value: seconds },
        ].map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center rounded-xl bg-white/85 border border-rose-100/80 px-2.5 py-1.5 sm:px-4 sm:py-2 shadow-sm backdrop-blur-md min-w-[58px] sm:min-w-[70px]"
          >
            <span className="font-bold text-lg sm:text-2xl text-rose-600 font-mono tracking-tight">
              {String(item.value).padStart(2, '0')}
            </span>
            <span className="text-[10px] sm:text-xs font-medium text-rose-800/70 uppercase">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
