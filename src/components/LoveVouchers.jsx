import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Gift, CheckCircle2, Sparkles, Heart } from 'lucide-react';

export const LoveVouchers = ({ vouchers = [], nguoiGui = 'Con' }) => {
  const [openedVoucherIds, setOpenedVoucherIds] = useState(() => {
    try {
      const saved = localStorage.getItem('vn_2010_mom_vouchers');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('vn_2010_mom_vouchers', JSON.stringify(openedVoucherIds));
    } catch {
      // ignore
    }
  }, [openedVoucherIds]);

  const handleOpenVoucher = (id) => {
    if (!openedVoucherIds.includes(id)) {
      setOpenedVoucherIds((prev) => [...prev, id]);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="text-center mb-6">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
          <Gift className="h-3.5 w-3.5 text-amber-600" />
          <span>Phiếu Quà Tặng 20/10 Đặc Biệt</span>
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold font-serif-title text-gray-900 mt-2">
          Voucher Yêu Thương Dành Cho Mẹ
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          Mẹ chạm vào từng phiếu quà bên dưới để mở khóa đặc quyền vô thời hạn nhé!
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {vouchers.map((item, idx) => {
          const isOpened = openedVoucherIds.includes(item.id);

          return (
            <motion.div
              key={item.id || idx}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleOpenVoucher(item.id)}
              className={`relative overflow-hidden rounded-2xl border-2 cursor-pointer transition-all p-5 sm:p-6 shadow-md select-none ${
                isOpened
                  ? 'bg-gradient-to-r from-amber-50 via-rose-50 to-orange-50 border-amber-300'
                  : 'bg-white/95 border-dashed border-rose-300 hover:border-rose-400'
              }`}
            >
              {/* Left ticket cutout circles */}
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#fdfaf8] border-r-2 border-rose-300" />
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#fdfaf8] border-l-2 border-rose-300" />

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                      isOpened
                        ? 'bg-rose-500 text-white shadow-rose-200'
                        : 'bg-rose-100 text-rose-600'
                    }`}
                  >
                    <Gift className="h-6 w-6" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-rose-600 uppercase tracking-wide">
                        Phiếu quà #{idx + 1}
                      </span>
                      <span className="text-[11px] text-gray-500 font-medium">
                        • {item.hanDung || 'Vô thời hạn'}
                      </span>
                    </div>

                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 font-serif-title mt-0.5">
                      {item.tieuDe}
                    </h4>

                    <p className="text-sm sm:text-base text-gray-700 mt-1 leading-relaxed">
                      {item.moTa}
                    </p>
                  </div>
                </div>

                {/* Right side: Stamp or action */}
                <div className="shrink-0 self-end sm:self-center">
                  {isOpened ? (
                    <motion.div
                      initial={{ scale: 2, rotate: -30, opacity: 0 }}
                      animate={{ scale: 1, rotate: -8, opacity: 1 }}
                      transition={{ type: 'spring', damping: 14 }}
                      className="border-2 border-rose-600 text-rose-700 px-3.5 py-1.5 rounded-xl font-extrabold text-xs tracking-wider uppercase bg-white/90 shadow-sm flex items-center gap-1"
                    >
                      <CheckCircle2 className="h-4 w-4 text-rose-600" />
                      <span>ĐÃ KÍCH HOẠT</span>
                    </motion.div>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500 text-white text-xs font-semibold shadow-sm hover:bg-rose-600 transition-colors">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Chạm mở phiếu</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Sender guarantee footer */}
              <div className="mt-3 pt-2 border-t border-rose-100/80 flex items-center justify-between text-xs text-gray-500">
                <span className="italic">Bảo chứng bằng tình thương 100% của {nguoiGui}</span>
                <Heart className="h-3.5 w-3.5 text-rose-400 fill-rose-300" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
