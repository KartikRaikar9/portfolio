import { motion, useScroll, useTransform } from 'framer-motion';

export const HeroSection = () => {
  const { scrollY } = useScroll();
  const floatY = useTransform(scrollY, [0, 300], [0, 60]);

  return (
    <section className="relative overflow-hidden pt-24 pb-24">
      <div className="pointer-events-none absolute inset-0 -z-30">
        <div className="absolute -top-32 -left-16 h-80 w-80 rounded-full bg-pink-500/40 blur-3xl" />
        <div className="absolute -bottom-40 -right-10 h-96 w-96 rounded-full bg-sky-500/40 blur-3xl" />
        <div className="absolute top-1/4 right-1/4 h-72 w-72 rounded-full bg-indigo-500/40 blur-3xl" />
      </div>

      <motion.div
        style={{ y: floatY }}
        className="pointer-events-none absolute inset-x-0 -top-10 -z-20 flex justify-center"
      >
        <div className="h-64 w-[28rem] rounded-[2.5rem] bg-white/5 blur-3xl shadow-[0_0_80px_rgba(15,23,42,0.8)]" />
      </motion.div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 text-center md:flex-row md:text-left">
        <motion.div
          className="flex-1 space-y-5"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="inline-flex rounded-full bg-white/5 px-3 py-1 text-xs font-semibold tracking-[0.26em] text-slate-300/90">
            KARTIK RAIKAR • FULLSTACK • WEB
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Fullstack developer crafting glassy,{' '}
            <span className="text-sky-300">playful</span> web experiences.
          </h1>
          <p className="max-w-xl text-sm text-slate-300 sm:text-base">
            I&apos;m Kartik Raikar, a fullstack developer from Karwar, Karnataka, passionate about
            building seamless, Igloo-inspired product interfaces with depth, motion, and clean
            engineering.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97, y: 0 }}
              className="rounded-full bg-sky-400 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-400/40"
            >
              View Projects
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97, y: 0 }}
              className="rounded-full border border-white/20 bg-white/5 px-6 py-2.5 text-sm font-medium text-slate-50 backdrop-blur-xl"
            >
              Get in Touch
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="gradient-border glass-card relative flex-1 max-w-md p-6"
        >
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-slate-300/90">
            ABOUT ME
          </div>
          <p className="text-sm text-slate-100/90">
            Fullstack developer with a foundation in Information Science (B.E., Sahyadri College,
            7.96 CGPA) and hands-on experience in AI-powered products, cloud, and security. I enjoy
            turning real-world problems into clean, animated web experiences.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-[11px] text-slate-200/85">
            <div>
              <div className="mb-1 font-semibold text-slate-100">Stack</div>
              <p className="text-slate-200/80">
                React, Node.js, MongoDB, MySQL, Bootstrap, TypeScript, Tailwind.
              </p>
            </div>
            <div>
              <div className="mb-1 font-semibold text-slate-100">Certifications</div>
              <p className="text-slate-200/80">
                OCI AI Foundations (2025) • Cyber Security Foundation (Infosys Springboard).
              </p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 text-[11px] text-slate-200/85">
            <span className="rounded-full bg-white/10 px-3 py-1">Karwar, Karnataka, India</span>
            <span className="rounded-full bg-white/10 px-3 py-1">
              +91-8660314702 • kartikmanjunathraikar6@gmail.com
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1">
              X • LinkedIn • GitHub
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
