# Portfolio Website

A modern, responsive portfolio website built with React and Vite. Showcase your skills, projects, and experience with a beautiful, mobile-first design.

## Features

- 🎨 Modern and beautiful UI design
- 📱 Fully responsive (mobile-first approach)
- ⚡ Fast and optimized with Vite
- 🎭 Smooth animations and transitions
- 🌈 Gradient backgrounds and modern styling
- 📧 Contact form
- 🚀 Ready for deployment

## Sections

1. **Hero** - Introduction and call-to-action
2. **About** - Personal introduction and highlights
3. **Skills** - Technical skills with progress bars
4. **Projects** - Featured projects with links
5. **Experience** - Work experience timeline
6. **Contact** - Contact form and information
7. **Footer** - Social links and copyright

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Building for Production

To create a production build:

```bash
npm run build
```

The build files will be in the `dist` directory, ready for deployment.

## Deployment

### Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Vite and deploy

### Netlify

1. Push your code to GitHub
2. Import your repository on [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`

### Other Platforms

The `dist` folder contains static files that can be deployed to any static hosting service:
- GitHub Pages
- AWS S3
- Firebase Hosting
- Any web server

## Customization

### Update Personal Information

1. **Hero Section** (`src/components/Hero.jsx`):
   - Update name, title, and description
   - Update social media links

2. **About Section** (`src/components/About.jsx`):
   - Update the about text
   - Modify highlights

3. **Skills** (`src/components/Skills.jsx`):
   - Add or remove skills
   - Adjust skill levels

4. **Projects** (`src/components/Projects.jsx`):
   - Update project information
   - Add your project URLs

5. **Experience** (`src/components/Experience.jsx`):
   - Update work experience details

6. **Contact** (`src/components/Contact.jsx`):
   - Update contact information
   - Configure form submission (currently uses alert)

### Styling

- Global styles: `src/index.css`
- Component styles: Individual CSS files in `src/components/`
- Color scheme: Update CSS variables in `src/index.css`

### Colors

Modify the CSS variables in `src/index.css`:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  /* ... other colors */
}
```

## Technologies Used

- React 18
- Vite
- React Icons
- CSS3 (Custom properties, Grid, Flexbox)
- Modern JavaScript (ES6+)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contact

For questions or suggestions, please open an issue or contact through the portfolio website.

---

Made with ❤️ by Shivani
