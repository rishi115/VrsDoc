import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FileText, MapPin, Route, BarChart3, Receipt, LayoutDashboard, 
  Wallet, CalendarCheck, CalendarOff, CreditCard, ArrowRight 
} from 'lucide-react';
import { Feature } from '@/data/features';
import StatusBadge from './StatusBadge';
import { cn } from '@/lib/utils';
import { ComponentType } from 'react';

interface FeatureCardProps {
  feature: Feature;
  className?: string;
}

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  FileText,
  MapPin,
  Route,
  BarChart3,
  Receipt,
  LayoutDashboard,
  Wallet,
  CalendarCheck,
  CalendarOff,
  CreditCard,
};

const FeatureCard = ({ feature, className }: FeatureCardProps) => {
  const IconComponent = iconMap[feature.icon] || FileText;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Link
        to={`/panels/${feature.panel}/features/${feature.id}`}
        className={cn(
          'group flex flex-col rounded-xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-card-hover',
          className
        )}
      >
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
            <IconComponent className="h-5 w-5 text-primary" />
          </div>
          <StatusBadge status={feature.status} />
        </div>

        <h3 className="mb-2 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {feature.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {feature.shortDescription}
        </p>

        <div className="mt-4 flex items-center text-sm font-medium text-primary">
          Learn more
          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </Link>
    </motion.div>
  );
};

export default FeatureCard;
