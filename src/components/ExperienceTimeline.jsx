import { motion } from 'framer-motion';

const experience = [
  { title: 'Full Stack Developer Intern', company: 'Dream Tech Pvt Ltd', time: '9 Months', description: 'Built responsive interfaces, implemented backend APIs, and enhanced database flows.' },
  { title: 'Frontend Development', company: 'Freelance Projects', time: 'Ongoing', description: 'Delivered product-led UI solutions, animations, and cross-device experiences.' },
];

export default function ExperienceTimeline() {
  return (
    <section className="px-4 py-24 lg:px-8" id="experience">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Experience</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">A career focused on polished digital products.</h2>
        </div>
        <div className="space-y-6">
          {experience.map((item, index) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="glass rounded-[2rem] border border-white/10 p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xl font-semibold text-white">{item.title}</div>
                  <div className="text-sm text-slate-400">{item.company}</div>
                </div>
                <div className="rounded-full bg-white/5 px-4 py-2 text-sm text-slate-300">{item.time}</div>
              </div>
              <p className="mt-4 text-slate-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
