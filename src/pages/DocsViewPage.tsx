import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Clock, Menu, ChevronLeft, ChevronDown } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { DocsSidebar, MobileDocsSidebar } from '@/components/docs/DocsSidebar';
import { MarkdownContent } from '@/components/docs/MarkdownContent';
import { getCategory, getDocContent, extractTOC, DocCategory } from '@/lib/docs';
import { cn } from '@/lib/utils';

export default function DocsViewPage() {
  const { categoryId, '*': docPath } = useParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState<DocCategory | null>(null);
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toc, setToc] = useState<{ id: string; title: string; level: number }[]>([]);

  const currentPath = docPath || 'introduction';

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      
      if (!categoryId) {
        navigate('/docs');
        return;
      }

      const cat = await getCategory(categoryId);
      if (!cat) {
        navigate('/docs');
        return;
      }
      setCategory(cat);

      const doc = await getDocContent(categoryId, currentPath);
      setContent(doc);
      setToc(extractTOC(doc));
      setLoading(false);
    }

    loadData();
  }, [categoryId, currentPath, navigate]);

  // Find current and adjacent docs for navigation
  const findAdjacentDocs = () => {
    if (!category) return { prev: null, next: null };
    
    const allItems: { title: string; path: string }[] = [];
    category.sections.forEach(section => {
      section.items.forEach(item => {
        allItems.push(item);
      });
    });

    const currentIndex = allItems.findIndex(item => item.path === currentPath);
    
    return {
      prev: currentIndex > 0 ? allItems[currentIndex - 1] : null,
      next: currentIndex < allItems.length - 1 ? allItems[currentIndex + 1] : null,
    };
  };

  const { prev, next } = findAdjacentDocs();

  // Get current doc title
  const getCurrentDocTitle = () => {
    if (!category) return '';
    for (const section of category.sections) {
      const item = section.items.find(i => i.path === currentPath);
      if (item) return item.title;
    }
    return currentPath;
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </Layout>
    );
  }

  if (!category) {
    return null;
  }

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Mobile Header */}
        <div className="lg:hidden sticky top-16 z-30 bg-background border-b border-border">
          <div className="flex items-center justify-between px-4 py-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <Menu className="h-5 w-5" />
              <span className="text-sm font-medium">Menu</span>
            </button>
            <div className="text-sm text-muted-foreground">
              {category.title}
            </div>
          </div>
        </div>

        <div className="container max-w-screen-2xl mx-auto">
          <div className="flex">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block border-r border-border">
              <DocsSidebar 
                category={category} 
                currentPath={currentPath}
              />
            </div>

            {/* Mobile Sidebar */}
            <MobileDocsSidebar
              category={category}
              currentPath={currentPath}
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
            />

            {/* Main Content */}
            <main className="flex-1 min-w-0">
              <div className="max-w-3xl mx-auto px-4 lg:px-8 py-8">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                  <Link to="/docs" className="hover:text-foreground transition-colors">
                    Docs
                  </Link>
                  <ChevronRight className="h-4 w-4" />
                  <Link to={category.basePath} className="hover:text-foreground transition-colors">
                    {category.title}
                  </Link>
                  <ChevronRight className="h-4 w-4" />
                  <span className="text-foreground font-medium">{getCurrentDocTitle()}</span>
                </nav>

                {/* Content */}
                <article>
                  <MarkdownContent content={content} />
                </article>

                {/* Prev/Next Navigation */}
                <nav className="flex items-center justify-between mt-8 pt-8 border-t border-border">
                  {prev ? (
                    <Link
                      to={`${category.basePath}/${prev.path}`}
                      className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
                    >
                      <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                      <div>
                        <div className="text-xs text-muted-foreground">Previous</div>
                        <div className="font-medium">{prev.title}</div>
                      </div>
                    </Link>
                  ) : <div />}
                  
                  {next ? (
                    <Link
                      to={`${category.basePath}/${next.path}`}
                      className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-right group"
                    >
                      <div>
                        <div className="text-xs text-muted-foreground">Next</div>
                        <div className="font-medium">{next.title}</div>
                      </div>
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ) : <div />}
                </nav>
              </div>
            </main>

            {/* Table of Contents (Right Sidebar) */}
            <aside className="hidden xl:block w-64 flex-shrink-0 border-l border-border">
              <div className="sticky top-20 p-6">
                <p className="text-sm font-semibold text-foreground mb-4">On this page</p>
                <nav className="space-y-2">
                  {toc.filter(h => h.level <= 3).map((heading) => (
                    <a
                      key={heading.id}
                      href={`#${heading.id}`}
                      className={cn(
                        "block text-sm text-muted-foreground hover:text-foreground transition-colors",
                        heading.level === 2 && "font-medium",
                        heading.level === 3 && "pl-3 text-xs"
                      )}
                    >
                      {heading.title}
                    </a>
                  ))}
                </nav>

                {/* Version info */}
                <div className="mt-8 pt-6 border-t border-border">
                  <div className="text-xs text-muted-foreground">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="h-3 w-3" />
                      <span>Version {category.version}</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </Layout>
  );
}
