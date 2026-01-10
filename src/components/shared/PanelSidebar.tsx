import { Link, useLocation } from 'react-router-dom';
import { PanelType, getPanelInfo, getFeaturesByModule } from '@/data/features';
import { cn } from '@/lib/utils';

interface PanelSidebarProps {
  panelId: PanelType;
}

const PanelSidebar = ({ panelId }: PanelSidebarProps) => {
  const location = useLocation();
  const panelInfo = getPanelInfo(panelId);

  if (!panelInfo) return null;

  return (
    <aside className="w-64 shrink-0">
      <div className="sticky top-20">
        <div className="mb-6">
          <Link
            to={`/panels/${panelId}`}
            className="flex items-center gap-2 text-lg font-semibold text-foreground hover:text-primary transition-colors"
          >
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: `hsl(var(--panel-${panelId}))` }}
            />
            {panelInfo.title}
          </Link>
        </div>

        <nav className="space-y-6">
          {panelInfo.modules.map((module) => {
            const moduleFeatures = getFeaturesByModule(panelId, module);
            
            return (
              <div key={module}>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {module}
                </h4>
                <ul className="space-y-1">
                  {moduleFeatures.map((feature) => {
                    const isActive = location.pathname.includes(feature.id);
                    return (
                      <li key={feature.id}>
                        <Link
                          to={`/panels/${panelId}/features/${feature.id}`}
                          className={cn(
                            'block rounded-md px-3 py-2 text-sm transition-colors',
                            isActive
                              ? 'bg-primary text-primary-foreground font-medium'
                              : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                          )}
                        >
                          {feature.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default PanelSidebar;
