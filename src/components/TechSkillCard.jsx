import { motion } from 'framer-motion';

export default function TechSkillCard({ Icon, name, level, progress, accent }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      className="glass rounded-[2rem] border border-white/10 p-6 shadow-neon transition duration-300"
    >
      <div className="flex items-center gap-4">
        <div className={`flex h-14 w-14 items-center justify-center rounded-3xl bg-white/10 text-2xl text-white shadow-inner ${accent}`}>
          <Icon />
        </div>
        <div>
          <div className="text-lg font-semibold text-white">{name}</div>
          <div className="text-sm uppercase tracking-[0.25em] text-slate-400">{level}</div>
        </div>
      </div>
      <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-3 text-sm text-slate-400">{progress}% proficiency</div>
    </motion.div>
  );
}
