import { Home as HomeIcon, AlertCircle } from 'lucide-react';

export const NotFound = ({ onGoHome }) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-gradient-to-b from-rose-50 to-pink-100 text-center">
      <div className="max-w-md w-full bg-white/95 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-rose-200">
        <div className="h-16 w-16 rounded-full bg-rose-100 text-rose-600 mx-auto flex items-center justify-center mb-4">
          <AlertCircle className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 font-serif-title">
          Trang không tồn tại
        </h2>
        <p className="mt-3 text-sm text-gray-600 leading-relaxed">
          Đường dẫn này không chính xác hoặc đã được di chuyển. Bạn hãy quay về trang chủ để vào không gian dành cho Mẹ nhé!
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-rose-200 hover:shadow-rose-300 transition-all active:scale-95"
        >
          <HomeIcon className="h-4 w-4" />
          <span>Về trang chủ</span>
        </button>
      </div>
    </div>
  );
};
