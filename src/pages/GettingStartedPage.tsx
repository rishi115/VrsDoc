import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, CheckCircle2, Zap, Users, Settings } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';

const GettingStartedPage = () => {
  const steps = [
    {
      title: 'Choose your panel',
      description: 'Select the panel that matches your role: Company, Driver, Employee, or Vendor.',
      icon: Users,
    },
    {
      title: 'Explore features',
      description: 'Browse through the available features and modules specific to your panel.',
      icon: Zap,
    },
    {
      title: 'Configure settings',
      description: 'Set up your preferences and customize the platform to match your workflow.',
      icon: Settings,
    },
  ];

  return (
    <Layout>
      <div className="container py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Header */}
          <div className="mb-12 max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                <BookOpen className="h-6 w-6 text-primary-foreground" />
              </div>
            </div>
            <h1 className="mb-4 text-4xl font-bold text-foreground">Getting Started</h1>
            <p className="text-lg text-muted-foreground">
              Welcome to VRS Translink! This guide will help you get up and running with our transportation management platform.
            </p>
          </div>

          {/* Quick Start Steps */}
          <section className="mb-16">
            <h2 className="mb-6 text-2xl font-semibold text-foreground">Quick Start</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative rounded-xl border border-border bg-card p-6"
                >
                  <div className="absolute -top-3 left-6 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {index + 1}
                  </div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Platform Overview */}
          <section className="mb-16">
            <h2 className="mb-6 text-2xl font-semibold text-foreground">Platform Overview</h2>
            <div className="rounded-xl border border-border bg-card p-8">
              <p className="mb-6 text-muted-foreground leading-relaxed">
                VRS Translink is a comprehensive transportation management system designed to streamline fleet operations, 
                driver management, employee transportation, and vendor coordination. The platform is divided into four 
                specialized panels, each tailored to specific user roles and workflows.
              </p>
              
              <h3 className="mb-4 text-lg font-semibold text-foreground">Key Benefits</h3>
              <ul className="space-y-3">
                {[
                  'Real-time fleet tracking and monitoring',
                  'Automated trip scheduling and optimization',
                  'Mobile-first driver experience',
                  'Employee self-service booking portal',
                  'Vendor contract and payment management',
                  'Comprehensive analytics and reporting',
                ].map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Panel Links */}
          <section>
            <h2 className="mb-6 text-2xl font-semibold text-foreground">Explore Panels</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                { id: 'company', title: 'Company Panel', desc: 'Fleet and operations management' },
                { id: 'driver', title: 'Driver Panel', desc: 'Mobile tools for drivers' },
                { id: 'employee', title: 'Employee Panel', desc: 'Transportation booking' },
                { id: 'vendor', title: 'Vendor Panel', desc: 'Partner coordination' },
              ].map((panel) => (
                <Link
                  key={panel.id}
                  to={`/panels/${panel.id}`}
                  className="group flex items-center justify-between rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/20 hover:shadow-card-hover"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: `hsl(var(--panel-${panel.id}))` }}
                    />
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {panel.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{panel.desc}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </Link>
              ))}
            </div>
          </section>
        </motion.div>
      </div>
    </Layout>
  );
};

export default GettingStartedPage;
