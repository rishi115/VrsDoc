import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, CheckCircle2, Users } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PanelSidebar from '@/components/shared/PanelSidebar';
import StatusBadge from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { PanelType, getFeatureById, getPanelInfo } from '@/data/features';

const FeaturePage = () => {
  const { panelId, featureId } = useParams<{ panelId: string; featureId: string }>();
  const feature = getFeatureById(featureId || '');
  const panelInfo = getPanelInfo(panelId as PanelType);

  if (!feature || !panelInfo) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold">Feature not found</h1>
          <Button asChild className="mt-4">
            <Link to={`/panels/${panelId}`}>Back to Panel</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-12">
        <div className="flex gap-12">
          {/* Sidebar - Hidden on mobile */}
          <div className="hidden lg:block">
            <PanelSidebar panelId={panelId as PanelType} />
          </div>

          {/* Main Content */}
          <div className="flex-1 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Breadcrumb */}
              <Link
                to={`/panels/${panelId}`}
                className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronLeft className="mr-1 h-4 w-4" />
                Back to {panelInfo.title}
              </Link>

              {/* Feature Header */}
              <div className="mb-8">
                <div className="mb-4 flex items-center gap-4">
                  <StatusBadge status={feature.status} />
                  <span className="text-sm text-muted-foreground">{feature.module}</span>
                </div>
                <h1 className="mb-4 text-3xl font-bold text-foreground">{feature.title}</h1>
                <p className="text-lg text-muted-foreground">{feature.shortDescription}</p>
              </div>

              {/* Who Can Use */}
              <section className="mb-8 rounded-xl border border-border bg-card p-6">
                <div className="mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold text-foreground">Who can use this?</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {feature.whoCanUse.map((user) => (
                    <span
                      key={user}
                      className="rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground"
                    >
                      {user}
                    </span>
                  ))}
                </div>
              </section>

              {/* Problem Solved */}
              <section className="mb-8">
                <h2 className="mb-4 text-xl font-semibold text-foreground">Problem it solves</h2>
                <p className="text-muted-foreground leading-relaxed">{feature.problemSolved}</p>
              </section>

              {/* Key Capabilities */}
              <section className="mb-8">
                <h2 className="mb-4 text-xl font-semibold text-foreground">Key Capabilities</h2>
                <ul className="space-y-3">
                  {feature.keyCapabilities.map((capability, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                      <span className="text-foreground">{capability}</span>
                    </motion.li>
                  ))}
                </ul>
              </section>

              {/* How it Works */}
              <section className="mb-8">
                <h2 className="mb-4 text-xl font-semibold text-foreground">How it works</h2>
                <ol className="space-y-4">
                  {feature.howItWorks.map((step, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex gap-4"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                        {index + 1}
                      </span>
                      <div className="flex-1 pt-1">
                        <p className="text-foreground">{step}</p>
                      </div>
                    </motion.li>
                  ))}
                </ol>
              </section>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FeaturePage;
