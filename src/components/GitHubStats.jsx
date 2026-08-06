import { motion } from 'framer-motion';

const stats = [
  { label: 'Contributions', value: '1.8k' },
  { label: 'Repositories', value: '18' },
  { label: 'Followers', value: '120' },
];

export default function GitHubStats() {
  return (
    <section className="px-4 py-24 lg:px-8" id="github">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">GitHub Stats</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">A snapshot of my developer activity.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {stats.map((item, index) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="glass rounded-[2rem] p-8 text-center">
              <div className="text-4xl font-semibold text-white">{item.value}</div>
              <div className="mt-3 text-slate-400">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
