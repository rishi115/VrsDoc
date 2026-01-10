# Contributing to VRS Translink Documentation

Thank you for contributing to VRS Translink documentation! This guide explains how to add and edit documentation.

## 📁 Documentation Structure

All documentation files are stored in the `public/docs/` folder:

```
public/docs/
├── config.json              # Sidebar navigation configuration
├── company-panel/           # Company Panel docs
│   ├── introduction.md
│   ├── quick-start.md
│   ├── fleet-management.md
│   ├── trip-planning.md
│   └── analytics.md
├── driver-panel/            # Driver Panel docs
│   └── introduction.md
├── employee-panel/          # Employee Panel docs
│   └── introduction.md
├── vendor-panel/            # Vendor Panel docs
│   └── introduction.md
└── api/                     # API Reference docs
    └── introduction.md
```

## ✏️ Editing Existing Documentation

1. Navigate to the markdown file you want to edit in `public/docs/`
2. Make your changes using standard Markdown syntax
3. Commit and push to the `main` branch
4. The website will automatically rebuild and deploy

### Example: Editing Fleet Management docs

```bash
# Edit the file
code public/docs/company-panel/fleet-management.md

# Commit changes
git add public/docs/company-panel/fleet-management.md
git commit -m "docs: update fleet management documentation"
git push origin main
```

## ➕ Adding New Documentation

### Step 1: Create the Markdown File

Create a new `.md` file in the appropriate category folder:

```bash
# Example: Add a new "billing.md" file
touch public/docs/company-panel/billing.md
```

### Step 2: Write Your Content

Use standard Markdown syntax:

```markdown
# Page Title

Introduction paragraph here.

## Section Header

Content for this section.

### Subsection

More detailed content.

## Code Examples

\`\`\`javascript
const example = 'Hello World';
\`\`\`

## Tables

| Column 1 | Column 2 |
|----------|----------|
| Data 1   | Data 2   |

## Lists

- Item 1
- Item 2
- Item 3
```

### Step 3: Update the Navigation

Edit `public/docs/config.json` to add your new page to the sidebar:

```json
{
  "categories": [
    {
      "id": "company-panel",
      "sections": [
        {
          "title": "Features",
          "items": [
            { "title": "Fleet Management", "path": "fleet-management" },
            { "title": "Billing", "path": "billing", "status": "beta" }  // ← Add new item
          ]
        }
      ]
    }
  ]
}
```

### Step 4: Commit and Push

```bash
git add public/docs/
git commit -m "docs: add billing documentation"
git push origin main
```

## 📂 Adding a New Category

To add an entirely new documentation category:

### Step 1: Create the folder

```bash
mkdir public/docs/new-category
```

### Step 2: Add documentation files

```bash
touch public/docs/new-category/introduction.md
```

### Step 3: Update config.json

Add the new category to `public/docs/config.json`:

```json
{
  "categories": [
    // ... existing categories ...
    {
      "id": "new-category",
      "title": "New Category",
      "description": "Description of this category",
      "icon": "Code",
      "basePath": "/docs/new-category",
      "version": "1.0.0",
      "sections": [
        {
          "title": "Getting Started",
          "items": [
            { "title": "Introduction", "path": "introduction" }
          ]
        }
      ]
    }
  ]
}
```

### Available Icons

Use these icon names in the `icon` field:
- `Building2` - For company/business related
- `Car` - For driver/vehicle related
- `Users` - For employee/user related
- `Handshake` - For vendor/partner related
- `Code` - For API/developer related

## 🏷️ Status Badges

Add status badges to indicate feature maturity:

```json
{ "title": "Feature Name", "path": "feature", "status": "live" }
{ "title": "Feature Name", "path": "feature", "status": "beta" }
{ "title": "Feature Name", "path": "feature", "status": "coming-soon" }
{ "title": "Feature Name", "path": "feature", "status": "deprecated" }
```

## 📝 Markdown Features

### Supported Syntax

| Feature | Syntax |
|---------|--------|
| Headers | `# H1`, `## H2`, `### H3` |
| Bold | `**bold**` |
| Italic | `*italic*` or `_italic_` |
| Code | `` `inline code` `` |
| Code blocks | ` ``` ` with language |
| Links | `[text](url)` |
| Lists | `- item` or `1. item` |
| Tables | `\| col \| col \|` |
| Blockquotes | `> quote` |
| Horizontal rule | `---` |

### Code Block Languages

Specify the language for syntax highlighting:

````markdown
```javascript
const code = 'JavaScript';
```

```typescript
const code: string = 'TypeScript';
```

```bash
npm install package
```

```json
{ "key": "value" }
```

```yaml
key: value
```
````

## 🚀 Deployment

Deployment is automatic via GitHub Actions:

1. Push changes to `main` branch
2. GitHub Actions builds the site
3. Site deploys to GitHub Pages

Build typically takes 1-2 minutes.

## 📋 Best Practices

1. **Clear titles** - Use descriptive, scannable headings
2. **Code examples** - Include working code snippets
3. **Step-by-step** - Break complex tasks into numbered steps
4. **Links** - Link to related documentation
5. **Tables** - Use tables for structured data
6. **Keep updated** - Update docs when features change

## 🆘 Need Help?

- Open an issue on GitHub
- Contact the maintainers
