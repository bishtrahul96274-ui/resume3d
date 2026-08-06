import { motion } from 'framer-motion';

export default function FloatingLogo({ Icon, label, style }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, ease: 'easeOut' }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      className="floating-logo glass flex h-14 w-14 items-center justify-center rounded-3xl border border-white/10 bg-black/60 text-white shadow-neon"
      style={style}
      title={label}
    >
      {Icon ? <Icon className="h-7 w-7" /> : <span className="text-xs">{label}</span>}
    </motion.div>
  );
}
