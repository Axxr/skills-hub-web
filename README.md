# Skills Hub - Web Frontend

> Terminal-inspired UI for browsing and installing AI development skills

## 🎨 Design Aesthetic

**"Terminal Luxury"** - A minimalist, dark theme with monospace fonts that combines the raw power of terminal interfaces with refined, modern design.

### Color Palette
- **Background:** Deep black (`#0a0a0a`)
- **Panels:** Slightly lighter black (`#111111`)
- **Text:** Soft white (`#e0e0e0`)
- **Accent:** Matrix green (`#00ff41`)
- **Secondary:** Cyan (`#00f0ff`)

### Typography
- **Primary:** JetBrains Mono (monospace)
- All text uses monospace fonts for a cohesive terminal aesthetic

### Key Features
- Grid pattern background with scan line animation
- Terminal-style components with ASCII borders
- Cursor blink animations
- Hover glow effects
- Code block syntax highlighting

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
skills-hub-web/
├── app/
│   ├── page.tsx              # Home page with skill grid
│   ├── skills/
│   │   └── [id]/
│   │       └── page.tsx      # Skill detail page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles + animations
├── components/
│   ├── Header.tsx            # Navigation header
│   ├── Hero.tsx              # Landing hero section
│   ├── SkillCard.tsx         # Skill card component
│   ├── CategoryFilter.tsx    # Category filters
│   ├── InstallCommand.tsx    # Copy-to-clipboard command
│   └── MarkdownRenderer.tsx  # README renderer
├── public/                   # Static assets
├── tailwind.config.ts        # Tailwind + custom theme
└── package.json
```

## 🎯 Pages

### Home (`/`)
- Hero section with ASCII art logo
- Search bar and category filters
- Grid of skill cards with hover animations
- Terminal-style command preview

### Skill Detail (`/skills/[id]`)
- Full skill metadata (version, author, downloads)
- Platform compatibility list
- Dependencies
- Rendered README with syntax highlighting
- Install command with copy button

## 🎨 Custom Components

### SkillCard
- Terminal box styling
- Hover glow effect
- Tag display with truncation
- Download/rating stats

### MarkdownRenderer
- Custom syntax highlighting
- Terminal-style code blocks
- Styled headings, lists, tables
- Accent color for emphasis

### InstallCommand
- Copy-to-clipboard functionality
- Terminal command styling
- Success feedback animation

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS + Custom CSS
- **Animations:** Framer Motion
- **Markdown:** React Markdown + Rehype
- **Icons:** Lucide React

## 🌐 Environment Setup

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## 📦 Deployment

### Vercel (Recommended)
```bash
vercel
```

### Docker
```bash
docker build -t skills-hub-web .
docker run -p 3000:3000 skills-hub-web
```

## 🎭 Theme Customization

Edit `tailwind.config.ts` to customize colors:

```typescript
colors: {
  terminal: {
    bg: "#0a0a0a",        // Main background
    accent: "#00ff41",    // Primary accent (green)
    cyan: "#00f0ff",      // Secondary accent
    // ...
  }
}
```

## 🔮 Future Enhancements

- [ ] Dark/Light theme toggle
- [ ] Advanced search with filters
- [ ] User authentication
- [ ] Skill favorites/bookmarks
- [ ] Real-time skill updates
- [ ] Analytics dashboard
- [ ] Mobile-optimized layout

## 📄 License

MIT

---

Built with ❤ by Fabio | Powered by Next.js 14
