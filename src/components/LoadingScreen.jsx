import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-midnight"
    >
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          className="mx-auto mb-6 h-16 w-16 rounded-full border-2 border-primary/40 border-t-primary"
        />
        <div className="text-gradient text-xl font-semibold tracking-[0.3em] uppercase">Loading</div>
      </div>
    </motion.div>
  );
}
