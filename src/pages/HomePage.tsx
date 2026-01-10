import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Zap, Sparkles } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PanelCard from '@/components/shared/PanelCard';
import { Button } from '@/components/ui/button';
import { panels, releases } from '@/data/features';

const HomePage = () => {
  const latestRelease = releases[0];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-surface-subtle">
        <div className="absolute inset-0 hero-gradient opacity-[0.03]" />
        <div className="container relative py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-6 inline-flex items-center rounded-full border border-border bg-card px-4 py-1.5 text-sm">
              <Sparkles className="mr-2 h-4 w-4 text-accent" />
              <span className="text-muted-foreground">Version {latestRelease.version} is now available</span>
            </div>
            
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              VRS Translink{' '}
              <span className="text-gradient">Documentation</span>
            </h1>
            
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              Streamline your company's commute with our reliable employee transportation solutions. Complete guide to features, workflows, and releases.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="gap-2">
                <Link to="/getting-started">
                  <BookOpen className="h-5 w-5" />
                  Get Started
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2">
                <Link to="/panels/company">
                  Explore Panels
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Panels Grid */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-foreground">
              Four Powerful Panels
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Each panel is designed for specific user roles, providing tailored experiences and workflows.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {panels.map((panel) => (
              <motion.div key={panel.id} variants={itemVariants}>
                <PanelCard panel={panel} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Latest Releases */}
      <section className="bg-surface-subtle py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 flex items-end justify-between"
          >
            <div>
              <h2 className="mb-4 text-3xl font-bold text-foreground">
                Latest Releases
              </h2>
              <p className="text-muted-foreground">
                Stay up to date with the latest improvements and features.
              </p>
            </div>
            <Button asChild variant="ghost" className="hidden md:flex">
              <Link to="/releases">
                View all releases
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {releases.slice(0, 2).map((release) => (
              <motion.div
                key={release.version}
                variants={itemVariants}
                className="rounded-xl border border-border bg-card p-6"
              >
                <div className="mb-4 flex items-center gap-4">
                  <span className="rounded-lg bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">
                    v{release.version}
                  </span>
                  <span className="text-sm text-muted-foreground">{release.date}</span>
                </div>
                <ul className="space-y-2">
                  {release.changes.map((change, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span
                        className={`mt-1 inline-flex h-5 w-5 items-center justify-center rounded text-xs font-medium ${
                          change.type === 'new'
                            ? 'bg-status-live/10 text-status-live'
                            : change.type === 'improved'
                            ? 'bg-primary/10 text-primary'
                            : 'bg-status-beta/10 text-status-beta'
                        }`}
                      >
                        {change.type === 'new' ? '+' : change.type === 'improved' ? '↑' : '⚡'}
                      </span>
                      <span className="text-sm text-foreground">{change.description}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-6 text-center md:hidden">
            <Button asChild variant="outline">
              <Link to="/releases">
                View all releases
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-foreground">
              Quick Links
            </h2>
            <p className="text-muted-foreground">
              Jump to the most commonly accessed documentation.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-4 md:grid-cols-3"
          >
            {[
              { title: 'Fleet Tracking', description: 'Monitor vehicles in real-time', link: '/panels/company/features/fleet-tracking', icon: Zap },
              { title: 'Driver App', description: 'Mobile tools for drivers', link: '/panels/driver/features/driver-dashboard', icon: Zap },
              { title: 'Employee Booking', description: 'Book transportation easily', link: '/panels/employee/features/ride-booking', icon: Zap },
            ].map((item, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Link
                  to={item.link}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/20 hover:shadow-card-hover"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <ArrowRight className="ml-auto h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;
