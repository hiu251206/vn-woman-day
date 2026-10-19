import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { backgroundAudio } from '../utils/audioSynth';

export const MusicToggle = ({ className = '' }) => {
  const [isPlaying, setIsPlaying] = useState(() => backgroundAudio.isPlaying());

  const handleToggle = async () => {
    if (isPlaying) {
      backgroundAudio.pause();
      setIsPlaying(false);
    } else {
      const success = await backgroundAudio.play();
      setIsPlaying(success);
    }
  };

  return (
    <button
      onClick={handleToggle}
      type="button"
      className={`group relative flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-300 shadow-md ${
        isPlaying
          ? 'bg-rose-500 text-white shadow-rose-200 hover:bg-rose-600 scale-105'
          : 'bg-white/90 text-rose-700 backdrop-blur-md hover:bg-rose-50 border border-rose-200/60'
      } ${className}`}
      aria-label={isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
      title={isPlaying ? 'Nhấn để tắt nhạc nền' : 'Nhấn để bật nhạc nền êm dịu'}
    >
      {isPlaying ? (
        <>
          <Volume2 className="h-4 w-4 animate-pulse text-white" />
          <span className="text-xs font-semibold">Nhạc: Đang phát</span>
          <span className="flex items-end gap-0.5 h-3 ml-0.5">
            <span className="w-0.5 h-full bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-0.5 h-2/3 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-0.5 h-full bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </span>
        </>
      ) : (
        <>
          <VolumeX className="h-4 w-4 text-rose-500 group-hover:scale-110 transition-transform" />
          <span className="text-xs font-medium text-rose-800">Bật nhạc nền</span>
        </>
      )}
    </button>
  );
};
