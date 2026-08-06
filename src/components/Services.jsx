import { motion } from 'framer-motion';

const services = [
  { title: 'UI/UX Design', description: 'Luxury product interfaces with motion-rich interactions and polished visuals.' },
  { title: 'Full Stack Development', description: 'End-to-end applications with React, Node, Express, and modern databases.' },
  { title: '3D Web Experiences', description: 'Immersive web visuals using Three.js and layered animation systems.' },
  { title: 'Performance Optimization', description: 'Fast loading, responsive designs, and smooth behavior across devices.' },
];

export default function Services() {
  return (
    <section className="px-4 py-24 lg:px-8" id="services">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Services</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">Premium digital services for ambitious brands.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <motion.div key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="glass rounded-[2rem] border border-white/10 p-8">
              <div className="text-xl font-semibold text-white">{service.title}</div>
              <p className="mt-4 text-slate-400">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
