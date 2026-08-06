import { motion } from 'framer-motion';

const certificates = [
  { title: 'Full Stack Web Development', issuer: 'Coursera' },
  { title: 'React & Node.js', issuer: 'Udemy' },
  { title: 'Modern CSS Design', issuer: 'edX' },
];

export default function Certificates() {
  return (
    <section className="px-4 py-24 lg:px-8" id="certificates">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Certificates</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">Recognized achievements in modern development.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {certificates.map((cert, index) => (
            <motion.div key={cert.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="glass rounded-[2rem] p-8">
              <div className="text-xl font-semibold text-white">{cert.title}</div>
              <div className="mt-3 text-sm text-slate-400">{cert.issuer}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
