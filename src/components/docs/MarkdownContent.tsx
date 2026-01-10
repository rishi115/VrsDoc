import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import './MarkdownContent.css';

interface MarkdownContentProps {
  content: string;
  className?: string;
}

export function MarkdownContent({ content, className }: MarkdownContentProps) {
  const html = useMemo(() => {
    return parseMarkdownToHTML(content);
  }, [content]);

  return (
    <div 
      className={cn("markdown-content", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function parseMarkdownToHTML(markdown: string): string {
  let html = markdown;
  
  // Escape HTML entities (but preserve some structure)
  html = html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  
  // Code blocks with language - must be done first
  html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
    const language = lang || 'text';
    return `<div class="code-block-wrapper"><div class="code-block-header"><span class="code-language">${language}</span></div><pre class="code-block"><code class="language-${language}">${code.trim()}</code></pre></div>`;
  });
  
  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  
  // Headers with IDs for linking
  html = html.replace(/^#### (.+)$/gm, (_, title) => {
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return `<h4 id="${id}">${title}</h4>`;
  });
  html = html.replace(/^### (.+)$/gm, (_, title) => {
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return `<h3 id="${id}">${title}</h3>`;
  });
  html = html.replace(/^## (.+)$/gm, (_, title) => {
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return `<h2 id="${id}">${title}</h2>`;
  });
  html = html.replace(/^# (.+)$/gm, (_, title) => {
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return `<h1 id="${id}">${title}</h1>`;
  });
  
  // Bold and Italic
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  html = html.replace(/_([^_]+)_/g, '<em>$1</em>');
  
  // Images (must be before links!)
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
    return `<figure class="doc-image"><img src="${src}" alt="${alt}" loading="lazy" />${alt ? `<figcaption>${alt}</figcaption>` : ''}</figure>`;
  });
  
  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, url) => {
    const isExternal = url.startsWith('http');
    const target = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${url}" class="doc-link"${target}>${text}${isExternal ? ' ↗' : ''}</a>`;
  });
  
  // Horizontal rules
  html = html.replace(/^---$/gm, '<hr class="divider" />');
  html = html.replace(/^━+$/gm, '<hr class="divider thick" />');
  
  // Blockquotes
  html = html.replace(/^&gt; (.+)$/gm, '<blockquote>$1</blockquote>');
  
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
    
    return `<div class="table-wrapper"><table><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table></div>`;
  });
  
  // Process lists - handle unordered lists
  const lines = html.split('\n');
  let result: string[] = [];
  let inUL = false;
  let inOL = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const ulMatch = line.match(/^- (.+)$/);
    const olMatch = line.match(/^(\d+)\. (.+)$/);
    
    if (ulMatch) {
      if (!inUL) {
        if (inOL) { result.push('</ol>'); inOL = false; }
        result.push('<ul>');
        inUL = true;
      }
      result.push(`<li>${ulMatch[1]}</li>`);
    } else if (olMatch) {
      if (!inOL) {
        if (inUL) { result.push('</ul>'); inUL = false; }
        result.push('<ol>');
        inOL = true;
      }
      result.push(`<li>${olMatch[2]}</li>`);
    } else {
      if (inUL) { result.push('</ul>'); inUL = false; }
      if (inOL) { result.push('</ol>'); inOL = false; }
      result.push(line);
    }
  }
  if (inUL) result.push('</ul>');
  if (inOL) result.push('</ol>');
  
  html = result.join('\n');
  
  // Paragraphs - wrap standalone lines that aren't already in tags
  html = html.replace(/^(?!<[a-z/]|$|\s*$)(.+)$/gm, '<p>$1</p>');
  
  // Clean up nested issues
  html = html.replace(/<p>(<[huo])/g, '$1');
  html = html.replace(/(<\/[huo][l1-6]?>)<\/p>/g, '$1');
  html = html.replace(/<p>(<div)/g, '$1');
  html = html.replace(/(<\/div>)<\/p>/g, '$1');
  html = html.replace(/<p>(<hr)/g, '$1');
  html = html.replace(/<p>(<blockquote>)/g, '$1');
  html = html.replace(/(<\/blockquote>)<\/p>/g, '$1');
  html = html.replace(/<p><\/p>/g, '');
  
  // Fix consecutive blockquotes
  html = html.replace(/<\/blockquote>\n<blockquote>/g, '<br/>');
  
  return html;
}
