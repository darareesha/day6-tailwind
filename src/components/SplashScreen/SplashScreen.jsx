import { useEffect } from 'react';
import { motion } from 'framer-motion';

const SPLASH_IMAGE = '/images/splash-toy-shelf.png';
const DURATION_MS = 4000;

export default function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish?.();
    }, DURATION_MS);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] overflow-hidden bg-sky-50"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      {/* Background Image */}
      <img
        src={SPLASH_IMAGE}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-contain"
      />

      {/* Soft overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-sky-100/60 via-white/40 to-violet-100/60" />

      {/* Title */}
      <div className="absolute top-12 left-1/2 z-10 w-full -translate-x-1/2 px-6 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 drop-shadow-lg sm:text-6xl">
          Toy Chest
        </h1>

        <p className="mt-3 text-sm font-medium text-slate-700 sm:text-base">
          Loading your toy shop...
        </p>
      </div>
    </motion.div>
  );
}