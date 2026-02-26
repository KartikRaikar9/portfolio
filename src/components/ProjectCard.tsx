import { motion } from 'framer-motion';
import { MouseEvent, useState } from 'react';

type ProjectCardProps = {
  title: string;
  subtitle?: string;
  description: string;
  accent?: 'sky' | 'pink' | 'indigo' | 'purple';
};

export const ProjectCard = ({
  title,
  subtitle,
  description,
  accent = 'sky'
}: ProjectCardProps) => {
  const [, setCoords] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y });
    e.currentTarget.style.setProperty('--x', `${x}%`);
    e.currentTarget.style.setProperty('--y', `${y}%`);
  };

  const accentClass =
    accent === 'pink'
      ? 'bg-pink-400/50'
      : accent === 'indigo'
      ? 'bg-indigo-400/50'
      : accent === 'purple'
      ? 'bg-purple-400/50'
      : 'bg-sky-400/50';

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={{
        y: -8,
        scale: 1.03,
        rotateX: -2,
        rotateY: 2,
        boxShadow: '0 30px 80px rgba(15,23,42,0.6)'
      }}
      style={{ transformStyle: 'preserve-3d' }}
      className="gradient-border glass-card spotlight group relative flex h-full flex-col justify-between p-5"
    >
      <div>
        {subtitle && (
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300/90">
            {subtitle}
          </p>
        )}
        <h3 className="mb-2 text-lg font-semibold text-slate-50">{title}</h3>
        <p className="text-xs text-slate-200/90">{description}</p>
      </div>

      <div className="mt-4 flex items-center justify-between text-[11px] text-slate-200/80">
        <span className="rounded-full bg-slate-950/30 px-3 py-1">
          React • Tailwind • Motion
        </span>
        <span className="transition-transform group-hover:translate-x-1">View case →</span>
      </div>

      <div className={`pointer-events-none absolute -right-4 -top-4 h-10 w-10 rounded-full ${accentClass} blur-xl`} />
    </motion.article>
  );
};
