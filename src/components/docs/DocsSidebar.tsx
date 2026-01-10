import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, Building2, Car, Users, Handshake, Code, ExternalLink, Menu, X } from 'lucide-react';
import { DocCategory, DocSection, getDocsConfig } from '@/lib/docs';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  Car,
  Users,
  Handshake,
  Code,
};

interface DocsSidebarProps {
  category: DocCategory;
  currentPath?: string;
  className?: string;
}

function SidebarSection({ section, basePath, currentPath }: { section: DocSection; basePath: string; currentPath?: string }) {
  const [isExpanded, setIsExpanded] = useState(true);
  
  const hasActiveItem = section.items.some(item => currentPath === item.path);
  
  useEffect(() => {
    if (hasActiveItem) {
      setIsExpanded(true);
    }
  }, [hasActiveItem]);

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
      >
        <span>{section.title}</span>
        {isExpanded ? (
          <ChevronDown className="h-4 w-4" />
        ) : (
          <ChevronRight className="h-4 w-4" />
        )}
      </button>
      
      {isExpanded && (
        <div className="mt-1 space-y-1">
          {section.items.map((item) => {
            const itemPath = `${basePath}/${item.path}`;
            const isActive = currentPath === item.path;
            
            return (
              <Link
                key={item.path}
                to={itemPath}
                className={cn(
                  "flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                <span>{item.title}</span>
                {item.status && item.status !== 'live' && (
                  <span className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded font-medium",
                    item.status === 'beta' && "bg-yellow-500/20 text-yellow-600 dark:text-yellow-400",
                    item.status === 'coming-soon' && "bg-gray-500/20 text-gray-600 dark:text-gray-400",
                    item.status === 'deprecated' && "bg-red-500/20 text-red-600 dark:text-red-400"
                  )}>
                    {item.status === 'coming-soon' ? 'Soon' : item.status}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function DocsSidebar({ category, currentPath, className }: DocsSidebarProps) {
  const IconComponent = iconMap[category.icon];
  
  return (
    <aside className={cn("w-64 flex-shrink-0", className)}>
      <div className="sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto pb-8">
        {/* Category Header */}
        <div className="mb-6 px-3">
          <Link 
            to={category.basePath}
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
          >
            {IconComponent && <IconComponent className="h-5 w-5 text-primary" />}
            <span className="font-semibold">{category.title}</span>
          </Link>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded">
              v{category.version}
            </span>
          </div>
        </div>
        
        {/* Navigation */}
        <nav>
          {category.sections.map((section) => (
            <SidebarSection
              key={section.title}
              section={section}
              basePath={category.basePath}
              currentPath={currentPath}
            />
          ))}
        </nav>
        
        {/* Other Categories */}
        <div className="mt-8 pt-6 border-t border-border px-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Other Docs
          </p>
          <OtherCategories currentCategoryId={category.id} />
        </div>
      </div>
    </aside>
  );
}

function OtherCategories({ currentCategoryId }: { currentCategoryId: string }) {
  const [categories, setCategories] = useState<DocCategory[]>([]);
  
  useEffect(() => {
    getDocsConfig().then(config => {
      setCategories(config.categories.filter(c => c.id !== currentCategoryId));
    });
  }, [currentCategoryId]);
  
  return (
    <div className="space-y-1">
      {categories.map(cat => {
        const Icon = iconMap[cat.icon];
        return (
          <Link
            key={cat.id}
            to={cat.basePath}
            className="flex items-center gap-2 px-2 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent"
          >
            {Icon && <Icon className="h-4 w-4" />}
            <span>{cat.title}</span>
          </Link>
        );
      })}
    </div>
  );
}

// Mobile sidebar
export function MobileDocsSidebar({ 
  category, 
  currentPath,
  isOpen,
  onClose 
}: DocsSidebarProps & { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;
  
  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-72 bg-background border-r border-border z-50 lg:hidden overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <span className="font-semibold">Navigation</span>
          <button onClick={onClose} className="p-2 hover:bg-accent rounded-md">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-4">
          <DocsSidebar category={category} currentPath={currentPath} className="w-full" />
        </div>
      </div>
    </>
  );
}
