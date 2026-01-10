import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import PanelSidebar from '@/components/shared/PanelSidebar';
import FeatureCard from '@/components/shared/FeatureCard';
import { PanelType, getPanelInfo, getFeaturesByPanel } from '@/data/features';
import { Building2, Car, Users, Handshake } from 'lucide-react';
import { ComponentType } from 'react';

const iconMap: Record<string, ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Building2,
  Car,
  Users,
  Handshake,
};

const PanelPage = () => {
  const { panelId } = useParams<{ panelId: string }>();
  const panelInfo = getPanelInfo(panelId as PanelType);
  const features = getFeaturesByPanel(panelId as PanelType);

  if (!panelInfo) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold">Panel not found</h1>
        </div>
      </Layout>
    );
  }

  const IconComponent = iconMap[panelInfo.icon] || Building2;

  return (
    <Layout>
      <div className="container py-12">
        <div className="flex gap-12">
          {/* Sidebar - Hidden on mobile */}
          <div className="hidden lg:block">
            <PanelSidebar panelId={panelId as PanelType} />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Panel Header */}
              <div className="mb-12">
                <div className="mb-6 flex items-center gap-4">
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: `hsl(var(--panel-${panelId}) / 0.1)` }}
                  >
                    <IconComponent
                      className="h-8 w-8"
                      style={{ color: `hsl(var(--panel-${panelId}))` }}
                    />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-foreground">{panelInfo.title}</h1>
                    <p className="text-muted-foreground">{panelInfo.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {panelInfo.modules.map((module) => (
                    <span
                      key={module}
                      className="rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground"
                    >
                      {module}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features Grid */}
              <div>
                <h2 className="mb-6 text-xl font-semibold text-foreground">
                  All Features ({features.length})
                </h2>
                <div className="grid gap-6 md:grid-cols-2">
                  {features.map((feature, index) => (
                    <motion.div
                      key={feature.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <FeatureCard feature={feature} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PanelPage;
