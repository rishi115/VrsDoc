import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Car, Users, Handshake, Code, ArrowRight, Search, Book } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { getDocsConfig, DocCategory } from '@/lib/docs';
import { motion } from 'framer-motion';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  Car,
  Users,
  Handshake,
  Code,
};

export default function DocsHomePage() {
  const [categories, setCategories] = useState<DocCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    getDocsConfig()
      .then(config => {
        setCategories(config.categories);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredCategories = categories.filter(cat =>
    cat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
          <div className="container max-w-5xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                <Book className="h-4 w-4" />
                <span className="text-sm font-medium">Documentation</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                VRS Translink Docs
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Everything you need to manage employee transportation effectively. 
                Explore guides, panel documentation, and tutorials.
              </p>
              
              {/* Search */}
              <div className="relative max-w-xl mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search documentation..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16">
          <div className="container max-w-6xl mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCategories.map((category, index) => {
                const IconComponent = iconMap[category.icon];
                
                return (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Link
                      to={`${category.basePath}/introduction`}
                      className="block h-full p-6 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-lg transition-all group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                          {IconComponent && (
                            <IconComponent className="h-6 w-6 text-primary" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <h2 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                              {category.title}
                            </h2>
                            <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                              v{category.version}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-4">
                            {category.description}
                          </p>
                          
                          {/* Quick links */}
                          <div className="space-y-1">
                            {category.sections[0]?.items.slice(0, 2).map(item => (
                              <div key={item.path} className="text-sm text-muted-foreground">
                                → {item.title}
                              </div>
                            ))}
                          </div>
                          
                          <div className="flex items-center gap-1 mt-4 text-sm text-primary font-medium">
                            <span>Get Started</span>
                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-16 bg-muted/30">
          <div className="container max-w-4xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
              Popular Topics
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: 'Quick Start', path: '/docs/company-panel/quick-start', icon: '🚀' },
                { title: 'API Introduction', path: '/docs/api/introduction', icon: '🔌' },
                { title: 'Fleet Management', path: '/docs/company-panel/fleet-management', icon: '🚗' },
                { title: 'Trip Planning', path: '/docs/company-panel/trip-planning', icon: '📍' },
                { title: 'Driver App', path: '/docs/driver-panel/introduction', icon: '📱' },
                { title: 'Analytics', path: '/docs/company-panel/analytics', icon: '📊' },
              ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center gap-3 p-4 bg-background border border-border rounded-lg hover:border-primary/50 transition-colors"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-medium text-foreground">{item.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Edit on GitHub CTA */}
        <section className="py-16">
          <div className="container max-w-4xl mx-auto px-4 text-center">
            <div className="bg-card border border-border rounded-xl p-8">
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Help us improve the docs
              </h2>
              <p className="text-muted-foreground mb-4">
                Found an issue or want to contribute? Edit the documentation on GitHub.
              </p>
              <a
                href="https://github.com/yourusername/vrs-translink-docs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                Edit on GitHub
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
