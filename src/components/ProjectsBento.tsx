import { motion } from 'framer-motion';
import { ProjectCard } from './ProjectCard';

const projects = [
  {
    id: 1,
    title: 'Unified Vehicle Inventory & Service Booking',
    subtitle: 'Showroom Ops • Nov 2025',
    description:
      'Backend + UI for managing vehicle inventory, service bookings, referrals, and rentals using MySQL and a clean booking interface.',
    accent: 'sky' as const
  },
  {
    id: 2,
    title: 'AI-Powered Personalized Health Tracker',
    subtitle: 'HealthTech • Jan 2026',
    description:
      'Early disease detection system using ML models to analyze lab results and symptoms with an interactive dashboard for trends and insights.',
    accent: 'pink' as const
  },
  {
    id: 3,
    title: 'AI-Based Remote Work Stress Monitoring',
    subtitle: 'Workplace Wellbeing • Feb 2026',
    description:
      'AI-driven platform that analyzes remote work patterns, flags boundary violations like overwork, and sends alerts to prevent burnout.',
    accent: 'indigo' as const
  },
  {
    id: 4,
    title: 'Skill Sangam Hackathon • 24h Build',
    subtitle: 'Hackathon • May 2025',
    description:
      'Overnight hackathon experience at Sahyadri College focusing on rapid ideation, prototyping, and problem-solving under pressure.',
    accent: 'purple' as const
  }
];

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

export const ProjectsBento = () => {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-28">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Selected Work</h2>
          <p className="mt-1 text-sm text-slate-300/90">
            A bento grid of product interfaces exploring motion, glass, and layered depth.
          </p>
        </div>
        <p className="text-xs text-slate-400">
          Hover cards to feel the lift &amp; parallax.
        </p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-5 md:grid-cols-6"
      >
        <motion.div
          variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: 20 } }}
          className="md:col-span-3 md:row-span-2"
        >
          <ProjectCard {...projects[0]} />
        </motion.div>

        <motion.div
          variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: 20 } }}
          className="md:col-span-3 md:row-span-1"
        >
          <ProjectCard {...projects[1]} />
        </motion.div>

        <motion.div
          variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: 20 } }}
          className="md:col-span-2 md:row-span-1"
        >
          <ProjectCard {...projects[2]} />
        </motion.div>
        <motion.div
          variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: 20 } }}
          className="md:col-span-2 md:row-span-1"
        >
          <ProjectCard {...projects[3]} />
        </motion.div>
      </motion.div>
    </section>
  );
};
