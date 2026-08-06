import { motion } from 'framer-motion';

const education = [
  { degree: 'Bachelor of Computer Applications', institution: 'Modern College', year: '2024', details: 'Strong foundation in computer science, programming, and software development.' },
];

export default function Education() {
  return (
    <section className="px-4 py-24 lg:px-8" id="education">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Education</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">Formal training that supports practical expertise.</h2>
        </div>
        <div className="space-y-6">
          {education.map((item, index) => (
            <motion.div key={item.degree} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="glass rounded-[2rem] border border-white/10 p-8">
              <div className="text-xl font-semibold text-white">{item.degree}</div>
              <div className="mt-2 text-sm text-slate-400">{item.institution} • {item.year}</div>
              <p className="mt-4 text-slate-400">{item.details}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
