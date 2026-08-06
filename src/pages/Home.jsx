import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { FiGithub, FiInstagram, FiLinkedin, FiMail, FiPhone, FiSend, FiMonitor, FiCode, FiSmartphone, FiShield, FiZap, FiBook, FiClock } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { SiHtml5, SiCss3, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiBootstrap, SiNodedotjs, SiExpress, SiDjango, SiMongodb, SiMysql, SiGit, SiGithub as SiGithubIcon, SiVisualstudiocode, SiPostman, SiDocker, SiFigma, SiFramer, SiThreedotjs, SiGsap } from 'react-icons/si';
import emailjs from 'emailjs-com';
import gsap from 'gsap';
import ThreeScene from '../components/ThreeScene';
import FloatingLogo from '../components/FloatingLogo';
import SectionHeader from '../components/SectionHeader';
import GitHubStats from '../components/GitHubStats';
import Certificates from '../components/Certificates';
import ExperienceTimeline from '../components/ExperienceTimeline';
import Services from '../components/Services';
import Education from '../components/Education';
import TechSkillCard from '../components/TechSkillCard';
import { techLogos } from '../config/techLogos';
import { siteConfig } from '../config/siteConfig';

const heroFloatingLogos = [
  { name: 'React', top: '10%', left: '8%' },
  { name: 'JavaScript', top: '18%', right: '10%' },
  { name: 'Node.js', bottom: '22%', left: '12%' },
  { name: 'MongoDB', bottom: '18%', right: '14%' },
  { name: 'TypeScript', top: '30%', right: '18%' },
  { name: 'Tailwind CSS', bottom: '24%', left: '28%' },
];

const projects = siteConfig.projects;

const categories = ['All', ...new Set(projects.map((project) => project.category))];

const stats = [
  { label: 'Projects Delivered', value: '10+' },
  { label: 'Real-World Projects', value: '10+' },
  { label: 'Months Experience', value: '9+' },
  { label: 'Global Reach', value: '0' },
];

const featureCards = [
  { title: 'Problem Solving', description: 'Finding efficient and scalable solutions.', Icon: FiZap },
  { title: 'Fast Learner', description: 'Quickly learning new technologies.', Icon: FiBook },
  { title: 'Team Collaboration', description: 'Working effectively in teams.', Icon: FiMonitor },
  { title: 'Time Management', description: 'Delivering projects on schedule.', Icon: FiClock || FiMonitor },
  { title: 'Clean Code', description: 'Writing maintainable and readable code.', Icon: FiCode },
  { title: 'Performance Optimization', description: 'Building fast and optimized web applications.', Icon: FiShield },
];

const allSkills = [
  { name: 'HTML5', progress: 95, Icon: SiHtml5 },
  { name: 'CSS3', progress: 94, Icon: SiCss3 },
  { name: 'JavaScript', progress: 92, Icon: SiJavascript },
  { name: 'TypeScript', progress: 85, Icon: SiTypescript },
  { name: 'React.js', progress: 94, Icon: SiReact },
  { name: 'Next.js', progress: 88, Icon: SiNextdotjs },
  { name: 'Tailwind CSS', progress: 96, Icon: SiTailwindcss },
  { name: 'Bootstrap', progress: 90, Icon: SiBootstrap },
  { name: 'Node.js', progress: 88, Icon: SiNodedotjs },
  { name: 'Express.js', progress: 86, Icon: SiExpress },
  { name: 'Django', progress: 82, Icon: SiDjango },
  { name: 'MongoDB', progress: 88, Icon: SiMongodb },
  { name: 'MySQL', progress: 85, Icon: SiMysql },
  { name: 'Git', progress: 92, Icon: SiGit },
  { name: 'GitHub', progress: 94, Icon: SiGithubIcon },
  { name: 'VS Code', progress: 98, Icon: SiVisualstudiocode },
  { name: 'Postman', progress: 90, Icon: SiPostman },
  { name: 'Docker', progress: 80, Icon: SiDocker },
  { name: 'Figma', progress: 90, Icon: SiFigma },
  { name: 'Framer Motion', progress: 90, Icon: SiFramer },
  { name: 'Three.js', progress: 86, Icon: SiThreedotjs },
  { name: 'GSAP', progress: 88, Icon: SiGsap },
];

const whyChooseItems = [
  {
    title: 'Full Stack Development',
    description: 'Build responsive, scalable, and modern web applications using the latest technologies.',
    Icon: FiMonitor,
  },
  {
    title: 'Clean & Maintainable Code',
    description: 'Write structured, readable, optimized, and production-ready code following best practices.',
    Icon: FiCode,
  },
  {
    title: 'Responsive Design',
    description: 'Create websites that work perfectly across mobile, tablet, laptop, and desktop devices.',
    Icon: FiSmartphone,
  },
  {
    title: 'Secure & Reliable',
    description: 'Develop secure applications with authentication, validation, and reliable backend architecture.',
    Icon: FiShield,
  },
  {
    title: 'Problem Solving',
    description: 'Analyze complex problems and deliver practical, efficient, and user-friendly solutions.',
    Icon: FiZap,
  },
  {
    title: 'Continuous Learning',
    description: 'Always learning new technologies, improving skills, and building better projects every day.',
    Icon: FiBook,
  },
];

export default function Home() {
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [activeWord, setActiveWord] = useState(0);

  const words = useMemo(() => ['Full Stack Developer', 'UI/UX Engineer', '3D Web Builder'], []);

  useEffect(() => {
    const timer = setInterval(() => setActiveWord((prev) => (prev + 1) % words.length), 1800);
    return () => clearInterval(timer);
  }, [words]);

  useEffect(() => {
    gsap.from('.hero-badge', { duration: 1.2, y: -24, opacity: 0, ease: 'power3.out' });
    gsap.from('.floating-logo', { duration: 1.4, opacity: 0, y: 20, stagger: 0.08, ease: 'power3.out' });
  }, []);

  const filterProjects = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { serviceId, templateId, publicKey } = siteConfig.emailjs;

    if (serviceId && templateId && publicKey) {
      setStatus('Sending...');
      emailjs.send(serviceId, templateId, form, publicKey).then(() => {
        setStatus('Message sent successfully.');
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      }).catch(() => {
        setStatus('Failed to send. Please configure your EmailJS credentials.');
      });
    } else {
      const subject = encodeURIComponent(form.subject || 'Portfolio inquiry');
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nMessage: ${form.message}`);
      window.location.href = `mailto:${siteConfig.personal.email}?subject=${subject}&body=${body}`;
      setStatus('Your mail app opened with your message ready to send.');
    }
  };

  return (
    <main id="home" className="overflow-x-hidden text-white">
      <section className="relative min-h-screen overflow-hidden px-4 py-24 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(109,93,246,0.15),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.14),transparent_28%)]" />
        <div className="absolute left-[5%] top-[18%] h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-[8%] top-[12%] h-64 w-64 rounded-full bg-secondary/15 blur-3xl" />
        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="space-y-6">
            <div className="hero-badge flex flex-wrap items-center gap-4 rounded-full border border-white/10 bg-black/30 px-4 py-3 shadow-neon backdrop-blur-xl">
              <div className="rounded-full bg-primary/20 px-3 py-2 text-xs uppercase tracking-[0.3em] text-primary">Premium Developer</div>
              <p className="text-sm text-slate-300">Luxury digital solutions for product-led brands.</p>
            </div>
            <div className="space-y-4">
              <h1 className="text-5xl font-black leading-[0.9] text-white sm:text-6xl lg:text-7xl">Hi, I’m <span className="text-gradient">{siteConfig.personal.name}</span></h1>
              <p className="max-w-2xl text-2xl font-semibold text-slate-200 sm:text-3xl">{siteConfig.personal.title}</p>
              <p className="max-w-2xl text-slate-400">I create high-impact digital products using modern architectures, elegant interfaces, and immersive motion systems that feel premium and cutting-edge.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href={siteConfig.personal.resumeFile} download className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary px-7 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-white shadow-neon transition hover:scale-105">Download Resume</a>
              <a href="#projects" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-white/10">View Projects</a>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { icon: <FiPhone />, label: 'Call Me', value: siteConfig.personal.phone, href: `tel:${siteConfig.personal.phone}` },
                { icon: <FiMail />, label: 'Email', value: siteConfig.personal.email, href: `mailto:${siteConfig.personal.email}` },
                { icon: <FaWhatsapp />, label: 'WhatsApp', value: siteConfig.personal.whatsapp, href: siteConfig.social.whatsapp },
                { icon: <FiLinkedin />, label: 'LinkedIn', value: 'LinkedIn', href: siteConfig.social.linkedin },
              ].map((item) => (
                <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="glass rounded-3xl border border-white/10 p-4 text-sm text-slate-200 transition hover:-translate-y-1 hover:bg-white/10">
                  <div className="mb-2 flex items-center gap-2 text-base text-white">{item.icon} {item.label}</div>
                  <div className="text-xs text-slate-400 break-words">{item.value}</div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="relative">
            <div className="glass absolute inset-0 rounded-[2.5rem] border border-white/10 bg-black/30 shadow-neon" />
            <div className="relative rounded-[2.5rem] border border-white/10 bg-[#0A1222]/90 p-6 shadow-[0_0_80px_rgba(109,93,246,0.2)] backdrop-blur-xl">
              <ThreeScene />
              <div className="pointer-events-none absolute left-6 top-6 h-20 w-20 rounded-full border border-primary/30 bg-primary/10 blur-2xl" />
              <div className="pointer-events-none absolute right-6 top-10 h-12 w-12 rounded-full border border-secondary/40 bg-secondary/10 blur-2xl" />
              {heroFloatingLogos.map((item) => {
                const tech = techLogos.find((logo) => logo.name === item.name);
                return (
                  <FloatingLogo
                    key={item.name}
                    Icon={tech?.Icon}
                    label={item.name}
                    style={{ position: 'absolute', width: 72, height: 72, ...item }}
                  />
                );
              })}
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-slate-400">
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }} className="inline-flex flex-col items-center gap-2">
            <div className="h-14 w-[2px] bg-white/10" />
            <span className="text-sm uppercase tracking-[0.3em]">Scroll</span>
          </motion.div>
        </div>
      </section>

      <section id="about" className="px-4 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-[2rem] p-10">
            <SectionHeader label="About" title="Creative vision, strategic development, and polished execution." />
            <p className="text-slate-400">I am a Full Stack Developer with a BCA qualification and hands-on experience in building responsive web applications. I specialize in frontend development, backend architecture, database connectivity, REST API integration, CRUD operations, authentication, debugging, and AI-assisted solutions.</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {featureCards.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="glass rounded-[2rem] border border-white/10 bg-black/30 p-5 shadow-[0_20px_80px_rgba(109,93,246,0.08)] transition-transform duration-300 hover:-translate-y-1 hover:bg-white/10"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 text-2xl text-white shadow-neon">
                    <item.Icon />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {softSkills.map((skill) => (
                <div key={skill} className="rounded-3xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-200">{skill}</div>
              ))}
            </div>
          </motion.div>

          <motion.div id="skills" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-[2rem] p-10">
            <SectionHeader label="What I Know" title="Skills that power premium builds." />
            <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="space-y-6">
                <h2 className="text-3xl font-semibold text-white">All Skills</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
                  {allSkills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.03 }}
                      className="glass rounded-[2rem] border border-white/10 bg-black/30 p-5 shadow-[0_20px_80px_rgba(109,93,246,0.08)]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white/10 text-2xl text-white shadow-neon">
                          <skill.Icon />
                        </div>
                        <div className="text-base font-semibold text-white">{skill.name}</div>
                      </div>
                      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.progress}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                        />
                      </div>
                      <div className="mt-3 text-right text-sm font-semibold text-white">{skill.progress}%</div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {techLogos.filter((tech) => [
                  'HTML5','CSS3','JavaScript','React','Tailwind CSS','Bootstrap','Node.js','Express.js','MongoDB','MySQL','PostgreSQL','Git','GitHub','VS Code','Postman','Docker','Figma','Framer Motion','Three.js','GSAP'
                ].includes(tech.name)).map((tech) => (
                  <TechSkillCard key={tech.name} Icon={tech.Icon} name={tech.name} level={tech.level} progress={tech.progress} accent="bg-primary/20" />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Services />
      <ExperienceTimeline />
      <Education />
      <section id="projects" className="px-4 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-primary">Projects</p>
              <h2 className="text-3xl font-semibold sm:text-4xl">A curated collection of premium builds.</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button key={category} onClick={() => setFilter(category)} className={`rounded-full px-4 py-2 text-sm ${filter === category ? 'bg-primary text-white' : 'bg-white/10 text-slate-300'}`}>{category}</button>
              ))}
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filterProjects.map((project, index) => (
              <motion.article key={project.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="glass group relative overflow-hidden rounded-[2rem] p-6 shadow-[0_20px_120px_rgba(109,93,246,0.08)]">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <div className="mb-4 h-36 rounded-[1.25rem] border border-white/10 bg-gradient-to-br from-panel to-primary/20" />
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="text-sm uppercase tracking-[0.2em] text-primary">{project.category}</div>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs uppercase tracking-[0.2em] text-emerald-300">{project.status}</span>
                  </div>
                  {project.badges ? (
                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.badges.map((badge) => (
                        <span key={badge} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-200">{badge}</span>
                      ))}
                    </div>
                  ) : null}
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="group mb-4 inline-block overflow-hidden rounded-3xl border border-white/10 bg-slate-950/60 transition hover:scale-[1.01]">
                    <img src={project.image} alt={`${project.title} logo`} className="h-36 w-full object-cover" />
                  </a>
                  <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                  {project.title === 'Bank Management System' ? (
                    <div className="mt-3 space-y-2 text-sm text-slate-400">
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="block underline decoration-primary/30">GitHub Repository: {project.github}</a>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="block underline decoration-primary/30">Public URL: {project.liveUrl}</a>
                    </div>
                  ) : null}
                  <p className="mt-3 text-sm text-slate-400">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{tech}</span>)}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white">GitHub</a>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-white">Live Demo</a>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-secondary/30 bg-secondary/10 px-4 py-2 text-sm text-white">Launch</a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Certificates />
      <section id="why-choose-me" className="px-4 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader label="Why Choose Me" title="What I bring to every project." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {whyChooseItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                whileHover={{ y: -6 }}
                className="glass rounded-[2rem] border border-white/10 bg-black/40 p-8 shadow-[0_30px_90px_rgba(109,93,246,0.12)] transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_35px_120px_rgba(109,93,246,0.22)]"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 text-3xl text-white shadow-neon">
                  <item.Icon />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-slate-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <GitHubStats />

      <section id="contact" className="px-4 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass rounded-[2rem] p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Contact</p>
            <h2 className="mt-2 text-3xl font-semibold">Let’s build something exceptional.</h2>
            <div className="mt-8 space-y-4 text-slate-400">
              <div className="flex items-center gap-3"><FiPhone /> <span>{siteConfig.personal.phone}</span></div>
              <div className="flex items-center gap-3"><FiMail /> <span>{siteConfig.personal.email}</span></div>
              <div className="flex items-center gap-3"><FiSend /> <span>{siteConfig.personal.location}</span></div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/10 bg-white/10 p-3 text-white"><FiGithub /></a>
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/10 bg-white/10 p-3 text-white"><FiLinkedin /></a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/10 bg-white/10 p-3 text-white"><FiInstagram /></a>
              <a href={siteConfig.social.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/10 bg-white/10 p-3 text-white"><FaWhatsapp /></a>
            </div>
          </motion.div>
          <motion.form initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} onSubmit={handleSubmit} className="glass rounded-[2rem] p-8">
            <div className="grid gap-4 md:grid-cols-2">
              <input className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <input className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              <input className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <input className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
            </div>
            <textarea className="mt-4 min-h-40 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" placeholder="Your message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
            <button type="submit" className="mt-4 flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 font-semibold text-white">Send Message <FiSend /></button>
            {status ? <p className="mt-4 text-sm text-slate-400">{status}</p> : null}
          </motion.form>
        </div>
      </section>

      <footer className="border-t border-white/10 px-4 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="text-slate-400">© 2026 Rahul Bisht. All rights reserved.</div>
          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
            <a href="#home" className="hover:text-white">Back to Top</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="/privacy" className="hover:text-white">Privacy</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
