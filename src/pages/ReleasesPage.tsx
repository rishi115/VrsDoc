import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import { releases, PanelType } from '@/data/features';

const panelLabels: Record<PanelType, string> = {
  company: 'Company',
  driver: 'Driver',
  employee: 'Employee',
  vendor: 'Vendor',
};

const ReleasesPage = () => {
  return (
    <Layout>
      <div className="container py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-12 max-w-2xl">
            <h1 className="mb-4 text-4xl font-bold text-foreground">Release Notes</h1>
            <p className="text-lg text-muted-foreground">
              Stay up to date with the latest features, improvements, and experimental additions to VRS Translink.
            </p>
          </div>

          <div className="max-w-3xl space-y-8">
            {releases.map((release, releaseIndex) => (
              <motion.article
                key={release.version}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: releaseIndex * 0.1 }}
                className="relative border-l-2 border-border pl-8"
              >
                {/* Version marker */}
                <div className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                  <span className="h-2 w-2 rounded-full bg-primary-foreground" />
                </div>

                <div className="mb-6">
                  <div className="flex items-center gap-4">
                    <h2 className="text-2xl font-bold text-foreground">
                      Version {release.version}
                    </h2>
                    {releaseIndex === 0 && (
                      <span className="rounded-full bg-accent px-3 py-0.5 text-xs font-semibold text-accent-foreground">
                        Latest
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{release.date}</p>
                </div>

                <div className="space-y-4">
                  {release.changes.map((change, changeIndex) => (
                    <div
                      key={changeIndex}
                      className="rounded-lg border border-border bg-card p-4"
                    >
                      <div className="mb-2 flex items-center gap-3">
                        <span
                          className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold ${
                            change.type === 'new'
                              ? 'bg-status-live/10 text-status-live'
                              : change.type === 'improved'
                              ? 'bg-primary/10 text-primary'
                              : 'bg-status-beta/10 text-status-beta'
                          }`}
                        >
                          {change.type === 'new'
                            ? 'New'
                            : change.type === 'improved'
                            ? 'Improved'
                            : 'Experimental'}
                        </span>
                        {change.panel && (
                          <span className="text-xs text-muted-foreground">
                            {panelLabels[change.panel]} Panel
                          </span>
                        )}
                      </div>
                      <p className="text-foreground">{change.description}</p>
                    </div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default ReleasesPage;
