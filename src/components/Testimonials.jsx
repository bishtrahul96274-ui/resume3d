import { motion } from 'framer-motion';

const feedback = [
  { name: 'Aarav Sharma', role: 'Product Lead', text: 'Rahul delivered a polished web experience with exceptional performance and strong collaboration.' },
  { name: 'Neha Singh', role: 'Startup Founder', text: 'On-time delivery with thoughtful design direction and excellent backend implementation.' },
  { name: 'Sahil Patel', role: 'Creative Director', text: 'A premium portfolio and product launch that exceeded expectations with motion and detail.' },
];

export default function Testimonials() {
  return (
    <section className="px-4 py-24 lg:px-8" id="testimonials">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Testimonials</p>
          <h2 className="text-3xl font-semibold sm:text-4xl">Client feedback that reflects real trust.</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {feedback.map((item, index) => (
            <motion.div key={item.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="glass rounded-[2rem] p-8">
              <p className="text-slate-300">“{item.text}”</p>
              <div className="mt-6 text-white">{item.name}</div>
              <div className="text-sm text-slate-400">{item.role}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
