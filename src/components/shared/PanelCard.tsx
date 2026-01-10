import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, Car, Users, Handshake, Box, ArrowRight } from 'lucide-react';
import { PanelInfo } from '@/data/features';
import { cn } from '@/lib/utils';
import { ComponentType } from 'react';

interface PanelCardProps {
  panel: PanelInfo;
  className?: string;
}

const iconMap: Record<string, ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Building2,
  Car,
  Users,
  Handshake,
  Box,
};

const PanelCard = ({ panel, className }: PanelCardProps) => {
  const IconComponent = iconMap[panel.icon] || Box;

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <Link
        to={`/panels/${panel.id}`}
        className={cn(
          'group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-card transition-all hover:shadow-card-hover',
          className
        )}
      >
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `linear-gradient(135deg, hsl(var(--panel-${panel.id}) / 0.05) 0%, transparent 50%)`,
          }}
        />

        <div
          className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-xl transition-colors"
          style={{
            backgroundColor: `hsl(var(--panel-${panel.id}) / 0.1)`,
          }}
        >
          <IconComponent
            className="h-7 w-7"
            style={{ color: `hsl(var(--panel-${panel.id}))` }}
          />
        </div>

        <h3 className="relative mb-2 text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
          {panel.title}
        </h3>
        <p className="relative mb-6 text-sm text-muted-foreground">
          {panel.description}
        </p>

        <div className="relative mt-auto flex flex-wrap gap-2">
          {panel.modules.slice(0, 3).map((module) => (
            <span
              key={module}
              className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
            >
              {module}
            </span>
          ))}
          {panel.modules.length > 3 && (
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
              +{panel.modules.length - 3} more
            </span>
          )}
        </div>

        <div className="relative mt-6 flex items-center text-sm font-medium text-primary">
          Explore panel
          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </Link>
    </motion.div>
  );
};

export default PanelCard;
