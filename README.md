# Static Site Generator

A clean, minimalist static website with a landing page, about page, articles blog, and book reviews. Built with Node.js and Markdown.

## Features

- ✅ Clean, minimalist design inspired by Nat Eliason and Maggie Appleton
- ✅ Markdown-based content management
- ✅ Responsive design
- ✅ Article and book review sections
- ✅ Reading time estimates
- ✅ Simple build process

## Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

1. Build the site:
   ```bash
   npm run build
   ```

2. Start a local server:
   ```bash
   npm run serve
   ```

3. Open your browser to `http://localhost:8000`

### Adding Content

#### Articles

1. Create a new `.md` file in `content/articles/`
2. Add front matter at the top:
   ```markdown
   ---
   title: "Your Article Title"
   date: "2025-01-15"
   excerpt: "Brief description of your article"
   ---
   ```
3. Write your content in Markdown below the front matter
4. Run `npm run build` to regenerate the site

#### Book Reviews

1. Create a new `.md` file in `content/book-reviews/`
2. Add front matter:
   ```markdown
   ---
   title: "Book Title"
   author: "Author Name"
   date: "2025-01-10"
   rating: 5
   excerpt: "Brief review summary"
   ---
   ```
3. Write your review in Markdown
4. Run `npm run build` to regenerate the site

## Customization

### Personal Information

Update the following files with your information:

- `templates/base.html` - Change "Your Name" to your actual name
- `templates/index.html` - Update the hero section with your details
- `templates/about.html` - Write your about page content
- `css/style.css` - Customize colors, fonts, and styling

### Styling

The design uses a clean, minimalist aesthetic with:
- System fonts for optimal readability
- Subtle borders and shadows
- Muted color palette
- Responsive grid layouts
- Hover effects for interactivity

## Project Structure

```
├── content/
│   ├── articles/          # Article markdown files
│   └── book-reviews/      # Book review markdown files
├── templates/             # HTML templates
├── css/                   # Stylesheets
├── js/                    # JavaScript files
├── dist/                  # Generated static site
├── build.js              # Build script
└── package.json          # Dependencies and scripts
```

## Deployment

The `dist/` folder contains your complete static site. You can deploy it to:

- **Netlify**: Drag and drop the `dist/` folder
- **Vercel**: Connect your repository
- **GitHub Pages**: Push the `dist/` contents to a `gh-pages` branch
- **Any static hosting service**

## Scripts

- `npm run build` - Build the static site
- `npm run serve` - Start a local development server
- `npm run dev` - Build and serve (for development)

## License

MIT License - feel free to use this for your own projects!
