# Billboard Detection Documentation

This directory contains the comprehensive documentation for the Billboard Detection project, built with [Mintify](https://mintlify.com/).

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- **Mintify CLI** installed globally

### Installation

```bash
# Install Mintify globally
npm install -g mintlify

# Or install as a dev dependency
npm install --save-dev mintlify
```

## 📚 Documentation Structure

```
docs/
├── mint.json              # Mintify configuration
├── introduction.mdx       # Project overview
├── quickstart.mdx         # Setup guide
├── mobile/                # Mobile app documentation
│   ├── setup.mdx         # Mobile app setup
│   └── ai-analysis.mdx   # AI system guide
└── admin/                 # Admin dashboard docs
    └── overview.mdx      # Dashboard overview
```

## 🔧 Development

### Start Development Server

```bash
# Start local development server
mintlify dev

# Or use npm script
npm run docs:dev
```

The documentation will be available at `http://localhost:3000`

### Build for Production

```bash
# Build static files
mintlify build

# Or use npm script
npm run docs:build
```

### Deploy

```bash
# Deploy to Mintify hosting
mintlify deploy

# Or use npm script
npm run docs:deploy
```

## 📝 Writing Documentation

### File Format

All documentation files use the `.mdx` format, which supports:

- **Markdown** syntax
- **JSX components** for interactive elements
- **Frontmatter** for metadata

### Frontmatter

Each documentation file should include frontmatter:

```mdx
---
title: Page Title
description: Brief description of the page content
---

# Page Content
```

### Navigation

Update `mint.json` to modify the navigation structure:

```json
{
  "navigation": [
    {
      "group": "Group Name",
      "pages": [
        "page-name",
        "folder/page-name"
      ]
    }
  ]
}
```

## 🎨 Customization

### Theme

Customize the appearance in `mint.json`:

```json
{
  "theme": {
    "colors": {
      "primary": "#3B82F6",
      "secondary": "#7C3AED"
    }
  }
}
```

### Components

Create custom React components in the `components/` directory for interactive documentation elements.

## 📱 Features

- **Responsive Design**: Mobile-first approach
- **Search**: Full-text search across all content
- **Dark Mode**: Automatic theme switching
- **Code Highlighting**: Syntax highlighting for code blocks
- **Interactive Elements**: Embed videos, demos, and more

## 🔗 Useful Links

- [Mintify Documentation](https://mintlify.com/docs)
- [MDX Guide](https://mdxjs.com/)
- [Markdown Syntax](https://www.markdownguide.org/)

## 🚨 Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Kill process on port 3000
npx kill-port 3000
```

**Build errors:**
```bash
# Clear cache
mintlify dev --clear-cache
```

**Navigation not updating:**
- Check `mint.json` syntax
- Restart development server
- Clear browser cache

## 📚 Next Steps

1. **Start the development server**: `mintlify dev`
2. **Customize the theme**: Edit `mint.json`
3. **Add your content**: Write documentation in `.mdx` files
4. **Deploy**: Use `mintlify deploy` when ready

---

*This documentation is powered by Mintify - the modern documentation platform for developers.*
