// Types for documentation structure
export interface DocItem {
  title: string;
  path: string;
  status?: 'live' | 'beta' | 'coming-soon' | 'deprecated';
}

export interface DocSection {
  title: string;
  items: DocItem[];
}

export interface DocCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  basePath: string;
  version: string;
  sections: DocSection[];
}

export interface DocsConfig {
  categories: DocCategory[];
}

// Cache for docs config
let configCache: DocsConfig | null = null;

// Fetch docs configuration
export async function getDocsConfig(): Promise<DocsConfig> {
  if (configCache) {
    return configCache;
  }
  
  try {
    const response = await fetch('/docs/config.json');
    if (!response.ok) {
      throw new Error('Failed to load docs config');
    }
    configCache = await response.json();
    return configCache!;
  } catch (error) {
    console.error('Error loading docs config:', error);
    return { categories: [] };
  }
}

// Get a specific category by ID
export async function getCategory(categoryId: string): Promise<DocCategory | undefined> {
  const config = await getDocsConfig();
  return config.categories.find(cat => cat.id === categoryId);
}

// Fetch markdown content for a doc page
export async function getDocContent(categoryId: string, docPath: string): Promise<string> {
  try {
    const response = await fetch(`/docs/${categoryId}/${docPath}.md`);
    if (!response.ok) {
      throw new Error(`Doc not found: ${categoryId}/${docPath}`);
    }
    return await response.text();
  } catch (error) {
    console.error('Error loading doc:', error);
    return `# Page Not Found\n\nThe documentation page \`${docPath}\` could not be found in \`${categoryId}\`.\n\n[← Back to ${categoryId}](/docs/${categoryId})`;
  }
}

// Parse markdown to HTML (simple parser)
export function parseMarkdown(markdown: string): string {
  let html = markdown;
  
  // Escape HTML entities
  html = html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  
  // Code blocks with language
  html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
    const language = lang || 'text';
    return `<pre class="code-block" data-language="${language}"><code>${code.trim()}</code></pre>`;
  });
  
  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  
  // Headers
  html = html.replace(/^#### (.+)$/gm, '<h4>$1</h4>');
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
  
  // Bold and Italic
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  html = html.replace(/_(.+?)_/g, '<em>$1</em>');
  
  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="doc-link">$1</a>');
  
  // Horizontal rule
  html = html.replace(/^---$/gm, '<hr />');
  html = html.replace(/^━+$/gm, '<hr class="thick" />');
  
  // Blockquotes
  html = html.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');
  
  // Tables
  html = html.replace(/\|(.+)\|\n\|[-:| ]+\|\n((?:\|.+\|\n?)+)/g, (match, header, body) => {
    const headerCells = header.split('|').filter((c: string) => c.trim()).map((c: string) => 
      `<th>${c.trim()}</th>`
    ).join('');
    
    const bodyRows = body.trim().split('\n').map((row: string) => {
      const cells = row.split('|').filter((c: string) => c.trim()).map((c: string) =>
        `<td>${c.trim()}</td>`
      ).join('');
      return `<tr>${cells}</tr>`;
    }).join('');
    
    return `<table><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table>`;
  });
  
  // Unordered lists (must handle nested and consecutive items)
  const lines = html.split('\n');
  let inList = false;
  let listHtml = '';
  const processedLines: string[] = [];
  
  for (const line of lines) {
    if (line.match(/^- (.+)$/)) {
      if (!inList) {
        inList = true;
        listHtml = '<ul>';
      }
      listHtml += `<li>${line.replace(/^- /, '')}</li>`;
    } else {
      if (inList) {
        listHtml += '</ul>';
        processedLines.push(listHtml);
        listHtml = '';
        inList = false;
      }
      processedLines.push(line);
    }
  }
  if (inList) {
    listHtml += '</ul>';
    processedLines.push(listHtml);
  }
  html = processedLines.join('\n');
  
  // Ordered lists
  html = html.replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>');
  
  // Paragraphs (lines that don't start with HTML tags)
  html = html.replace(/^(?!<[a-z]|$|\s*$)(.+)$/gm, '<p>$1</p>');
  
  // Clean up empty paragraphs and fix nesting
  html = html.replace(/<p><\/p>/g, '');
  html = html.replace(/<p>(<h[1-6]>)/g, '$1');
  html = html.replace(/(<\/h[1-6]>)<\/p>/g, '$1');
  html = html.replace(/<p>(<ul>)/g, '$1');
  html = html.replace(/(<\/ul>)<\/p>/g, '$1');
  html = html.replace(/<p>(<table>)/g, '$1');
  html = html.replace(/(<\/table>)<\/p>/g, '$1');
  html = html.replace(/<p>(<pre)/g, '$1');
  html = html.replace(/(<\/pre>)<\/p>/g, '$1');
  html = html.replace(/<p>(<blockquote>)/g, '$1');
  html = html.replace(/(<\/blockquote>)<\/p>/g, '$1');
  html = html.replace(/<p>(<hr)/g, '$1');
  
  return html;
}

// Extract table of contents from markdown
export function extractTOC(markdown: string): { id: string; title: string; level: number }[] {
  const headings: { id: string; title: string; level: number }[] = [];
  const lines = markdown.split('\n');
  
  for (const line of lines) {
    const match = line.match(/^(#{1,3}) (.+)$/);
    if (match) {
      const level = match[1].length;
      const title = match[2];
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      headings.push({ id, title, level });
    }
  }
  
  return headings;
}
