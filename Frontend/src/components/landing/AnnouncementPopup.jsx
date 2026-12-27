import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const AUTO_CLOSE_MS = 180000; // 3 minutes

const AnnouncementPopup = ({ isDarkMode }) => {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      setIsOpen(false);
    }, AUTO_CLOSE_MS);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="announcement-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl ${
              isDarkMode
                ? 'bg-slate-900 border-slate-700 text-slate-200'
                : 'bg-white border-slate-200 text-slate-800'
            }`}
          >
            {/* Auto-close progress bar */}
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: AUTO_CLOSE_MS / 1000, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className="h-1 w-full bg-gradient-to-r from-blue-500 to-yellow-500"
            />

            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close announcement"
              className={`absolute top-4 right-4 p-1.5 rounded-lg transition-colors ${
                isDarkMode
                  ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="pr-8">
                <p className="text-xs font-bold tracking-widest uppercase text-yellow-500">
                  KHAN TRADING WORLD
                </p>
                <h2
                  id="announcement-title"
                  className={`mt-1 text-lg sm:text-xl font-bold leading-snug ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  Subject: Important Update Regarding Customer Principal Refund &amp; New Trading System
                </h2>
              </div>

              <div
                className={`space-y-3 text-sm leading-relaxed ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                <p className={`font-medium ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                  Dear Valued Customers,
                </p>
                <p>
                  We are pleased to inform you that, as part of the introduction of our new operational system, approximately 12,000 customers have already received their principal amounts.
                </p>
                <p>
                  Under this new system, our primary objective is to ensure that customers receive their respective principal amounts and that, subsequently, their accounts can resume trading operations under the new system.
                </p>
                <p>
                  For the remaining customers, we are working towards completing the principal repayment process within the next six months.
                </p>
                <p>
                  Once the respective principal repayment process is completed, the customers&apos; accounts will be eligible to resume trading operations in accordance with the applicable terms and conditions of the new system.
                </p>
                <p>
                  We sincerely appreciate your patience, trust and cooperation during this transition period.
                </p>
                <p>Thank you for your continued support.</p>
              </div>

              <div
                className={`pt-3 border-t flex items-end justify-between gap-4 ${
                  isDarkMode ? 'border-slate-800' : 'border-slate-200'
                }`}
              >
                <div>
                  <p className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Management
                  </p>
                  <p className="text-xs font-bold tracking-wider uppercase text-blue-500">
                    KHAN TRADING WORLD
                  </p>
                  <p className={`text-[11px] tracking-widest uppercase ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    BUILDING SUCCESS TOGETHER
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors shrink-0"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AnnouncementPopup;
