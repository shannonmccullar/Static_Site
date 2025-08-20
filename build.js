const fs = require('fs');
const path = require('path');
const MarkdownIt = require('markdown-it');
const frontMatter = require('front-matter');

// Configure markdown-it for better output
const md = new MarkdownIt({
  html: true,
  breaks: true,
  linkify: true
}).use(require('markdown-it-footnote'));

// Create output directory
const outputDir = 'dist';
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Copy static assets
function copyStaticAssets() {
  const staticDirs = ['css', 'js', 'images'];
  staticDirs.forEach(dir => {
    if (fs.existsSync(dir)) {
      const destDir = path.join(outputDir, dir);
      if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
      }
      fs.readdirSync(dir).forEach(file => {
        fs.copyFileSync(path.join(dir, file), path.join(destDir, file));
      });
    }
  });
}

// Read template
function readTemplate(templateName) {
  return fs.readFileSync(`templates/${templateName}.html`, 'utf8');
}

// Process Markdown files
function processMarkdownFiles() {
  const articles = [];
  const bookReviews = [];
  
  // Process articles
  if (fs.existsSync('content/articles')) {
    fs.readdirSync('content/articles').forEach(file => {
      if (file.endsWith('.md') || file.endsWith('.mmd')) {
        const content = fs.readFileSync(`content/articles/${file}`, 'utf8');
        const { attributes, body } = frontMatter(content);
        const html = md.render(body);
        
        articles.push({
          ...attributes,
          slug: file.replace('.md', '').replace('.mmd', '').toLowerCase().replace(/\s+/g, '-'),
          content: html
        });
      }
    });
  }
  
  // Process book reviews
  if (fs.existsSync('content/book-reviews')) {
    fs.readdirSync('content/book-reviews').forEach(file => {
      if (file.endsWith('.md') || file.endsWith('.mmd')) {
        const content = fs.readFileSync(`content/book-reviews/${file}`, 'utf8');
        const { attributes, body } = frontMatter(content);
        const html = md.render(body);
        
        bookReviews.push({
          ...attributes,
          slug: file.replace('.mmd', '').replace('.md', '').toLowerCase().replace(/\s+/g, '-'),
          content: html
        });
      }
    });
  }
  
  return { articles, bookReviews };
}

// Build pages
function buildPages() {
  const template = readTemplate('base');
  const { articles, bookReviews } = processMarkdownFiles();
  
  // Build index page
  const indexContent = readTemplate('index');
  
  // Get recent articles and reviews for the home page
  const recentArticles = articles.slice(0, 3); // Show 3 most recent
  const recentReviews = bookReviews.slice(0, 3); // Show 3 most recent
  
  // Create dynamic content for the cards
  const homeArticlesList = recentArticles.map(article => `
    <div class="recent-item">
      <h4><a href="/articles/${article.slug}.html">${article.title}</a></h4>
      <time datetime="${article.date}">${new Date(article.date).toLocaleDateString()}</time>
    </div>
  `).join('');
  
  const homeReviewsList = recentReviews.map(review => `
    <div class="recent-item">
      <h4><a href="/book-reviews/${review.slug}.html">${review.title}</a></h4>
      <time datetime="${review.date}">${new Date(review.date).toLocaleDateString()}</time>
    </div>
  `).join('');
  
  // Replace placeholders with actual content
  const dynamicIndexContent = indexContent
    .replace('{{recent-articles}}', homeArticlesList || '<p>No articles yet.</p>')
    .replace('{{recent-reviews}}', homeReviewsList || '<p>No reviews yet.</p>');
  
  const indexHtml = template
    .replace('{{content}}', dynamicIndexContent)
    .replace('{{title}}', 'Home')
    .replace('{{description}}', 'Welcome to my website');
  fs.writeFileSync(path.join(outputDir, 'index.html'), indexHtml);
  
  // Build about page
  const aboutContent = readTemplate('about');
  const aboutHtml = template
    .replace('{{content}}', aboutContent)
    .replace('{{title}}', 'About')
    .replace('{{description}}', 'About me');
  fs.writeFileSync(path.join(outputDir, 'about.html'), aboutHtml);
  
  // Build articles page
  const articlesTemplate = readTemplate('articles');
  const articlesList = articles.map(article => `
    <article class="article-preview">
      <h2><a href="/articles/${article.slug}.html">${article.title}</a></h2>
      <time datetime="${article.date}">${new Date(article.date).toLocaleDateString()}</time>
      <p>${article.excerpt || ''}</p>
    </article>
  `).join('');
  
  const articlesHtml = template
    .replace('{{content}}', articlesTemplate.replace('{{articles}}', articlesList))
    .replace('{{title}}', 'Articles')
    .replace('{{description}}', 'Articles and essays');
  fs.writeFileSync(path.join(outputDir, 'articles.html'), articlesHtml);
  
  // Build individual article pages
  articles.forEach(article => {
    const articleTemplate = readTemplate('article');
    const articleHtml = template
      .replace('{{content}}', articleTemplate
        .replace('{{title}}', article.title)
        .replace('{{date}}', new Date(article.date).toLocaleDateString())
        .replace('{{content}}', article.content))
      .replace('{{title}}', article.title)
      .replace('{{description}}', article.excerpt || article.title);
    fs.writeFileSync(path.join(outputDir, `articles/${article.slug}.html`), articleHtml);
  });
  
  // Build book reviews page
  const reviewsTemplate = readTemplate('book-reviews');
  const reviewsList = bookReviews.map(review => `
    <article class="review-preview">
      <h2><a href="/book-reviews/${review.slug}.html">${review.title}</a></h2>
      <div class="book-meta">
        <span class="author">by ${review.author}</span>
        <span class="rating">${'★'.repeat(review.rating)}${'☆'.repeat(5-review.rating)}</span>
      </div>
      <time datetime="${review.date}">${new Date(review.date).toLocaleDateString()}</time>
      <p>${review.excerpt || ''}</p>
    </article>
  `).join('');
  
  const reviewsHtml = template
    .replace('{{content}}', reviewsTemplate.replace('{{reviews}}', reviewsList))
    .replace('{{title}}', 'Book Reviews')
    .replace('{{description}}', 'Book reviews and recommendations');
  fs.writeFileSync(path.join(outputDir, 'book-reviews.html'), reviewsHtml);
  
  // Build individual book review pages
  bookReviews.forEach(review => {
    const reviewTemplate = readTemplate('book-review');
    const reviewHtml = template
      .replace('{{content}}', reviewTemplate
        .replace('{{title}}', review.title)
        .replace('{{author}}', review.author)
        .replace('{{rating}}', '★'.repeat(review.rating) + '☆'.repeat(5-review.rating))
        .replace('{{date}}', new Date(review.date).toLocaleDateString())
        .replace('{{content}}', review.content))
      .replace('{{title}}', review.title)
      .replace('{{description}}', review.excerpt || review.title);
    fs.writeFileSync(path.join(outputDir, `book-reviews/${review.slug}.html`), reviewHtml);
  });
}

// Main build function
function build() {
  console.log('Building static site...');
  copyStaticAssets();
  buildPages();
  console.log('Build complete!');
}

build();
