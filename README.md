# VRS Translink Documentation

Complete documentation website for VRS Translink transportation management platform.

## Tech Stack

- **Vite** - Build tool
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Framer Motion** - Animations
- **React Router** - Routing

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or bun

### Installation

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd vrs-translink-docs

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:8080`

## 📚 Documentation System

Documentation is stored as **Markdown files** in the `public/docs/` folder. When you push changes to GitHub, the site automatically rebuilds and deploys.

### Documentation Structure

```
public/docs/
├── config.json              # Navigation configuration
├── company-panel/           # Company Panel docs
│   ├── introduction.md
│   ├── quick-start.md
│   ├── fleet-management.md
│   └── ...
├── driver-panel/            # Driver Panel docs
├── employee-panel/          # Employee Panel docs
├── vendor-panel/            # Vendor Panel docs
└── api/                     # API Reference docs
```

### How to Edit Documentation

1. **Edit a markdown file** in `public/docs/`
2. **Commit and push** to the `main` branch
3. **Wait 1-2 minutes** for automatic deployment
4. **View changes** on the live site

### Adding New Pages

1. Create a new `.md` file in the appropriate folder
2. Update `public/docs/config.json` to add navigation
3. Push to GitHub

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed instructions.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/     # Reusable components
│   ├── layout/     # Layout components (Header, Footer)
│   ├── docs/       # Documentation components
│   ├── shared/     # Shared components (Cards, Badges)
│   └── ui/         # shadcn/ui components
├── data/           # Static data and types
├── hooks/          # Custom React hooks
├── lib/            # Utility functions (including docs parser)
└── pages/          # Page components

public/docs/        # Documentation markdown files
```

## Deployment

### GitHub Pages (Automatic)

Push to `main` branch → GitHub Actions builds → Deploys to GitHub Pages

### Manual Deployment

Build the project and deploy the `dist` folder:

```sh
npm run build
```
