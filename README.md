# Animated Portfolio - React + Vite

A stunning, production-ready React portfolio featuring heavy animations, 3D elements, and modern design. Built with Vite, Framer Motion, React Three Fiber, and Lottie animations.

## 🚀 Features

- **Modern Tech Stack**: React 18 + TypeScript + Vite
- **Heavy Animations**: Framer Motion for smooth page transitions and micro-interactions  
- **3D Elements**: React Three Fiber for interactive 3D scenes and particle systems
- **Vector Animations**: Lottie React for scalable animations
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Dark/Light Theme**: Persistent theme switching with smooth transitions
- **Performance Optimized**: Lazy loading, motion reduction support, and optimized assets
- **Accessibility**: Semantic HTML, keyboard navigation, and screen reader support

## 📋 Requirements

- **Node.js**: 18.0.0 or higher
- **npm**: 8.0.0 or higher

## 🛠️ Installation & Setup

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd animated-portfolio
   npm install
   ```

2. **Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

3. **Build for Production**
   ```bash
   npm run build
   npm run preview
   ```

## 📦 Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build optimized production bundle  
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality
- `npm run typecheck` - Run TypeScript type checking

## 🎨 Key Components

### Hero Section
- Animated gradient background with particle system
- Interactive 3D elements that respond to mouse movement
- Typewriter effect for dynamic taglines
- Smooth scroll indicators and navigation

### About Section  
- Animated profile card with 3D flip effect on hover
- Integrated Lottie animations for visual appeal
- Sequential text reveals triggered by scroll
- Animated statistics counters

### Skills Section
- Interactive skill cards with tilt effects
- Animated progress bars that fill on scroll
- Staggered entrance animations
- Responsive grid layout

### Projects Section
- Masonry layout with hover effects and overlays
- Filter system with animated transitions  
- Project cards with rotating animations
- Integrated demo links and GitHub repositories

### Experience Section
- Interactive vertical timeline
- Expandable experience entries
- Slide-in animations on scroll
- Technology stack badges

### Contact Section
- Animated contact form with validation
- Success state with Lottie animation
- Social media links with hover effects
- Glassmorphism design elements

## 🎭 Animation Features

- **Page Transitions**: Smooth fade and slide effects between sections
- **Scroll Animations**: Elements reveal and animate as they come into view
- **3D Interactions**: Mouse-responsive 3D objects and particle systems
- **Micro-interactions**: Button hovers, form focus states, and loading animations
- **Performance**: Respects `prefers-reduced-motion` for accessibility

## 🔧 Customization

### Disable 3D Elements
If you experience performance issues, you can disable 3D elements by setting the environment variable:

```bash
VITE_DISABLE_3D=true npm run dev
```

Or modify the `usePrefersReducedMotion` hook to always return `true`.

### Theme Customization
Update colors in `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: {
        500: '#your-color',
        600: '#your-darker-color',
      }
    }
  }
}
```

### Content Updates
- Update personal information in component files
- Replace placeholder images in `/public/assets/`
- Modify project data in `Projects.tsx`
- Update social links in `Contact.tsx` and `Footer.tsx`

## 📱 Performance & Accessibility

- **Responsive**: Optimized for mobile, tablet, and desktop
- **Performance**: Lazy loading, code splitting, and optimized assets
- **Accessibility**: ARIA labels, keyboard navigation, and semantic HTML
- **Motion**: Respects system motion preferences
- **SEO**: Meta tags and semantic structure

## 🐛 Troubleshooting

### Peer Dependency Issues
If you encounter peer dependency errors:
```bash
npm install --legacy-peer-deps
```

### 3D Rendering Issues  
- Ensure your browser supports WebGL
- Check if hardware acceleration is enabled
- Use the `VITE_DISABLE_3D=true` flag as fallback

### Performance on Mobile
- 3D elements automatically disable on small screens
- Particle systems are reduced on mobile devices
- Animations respect `prefers-reduced-motion`

## 🔍 Testing Checklist

✅ **Installation**: `npm install` runs without errors  
✅ **Development**: `npm run dev` starts successfully  
✅ **Build**: `npm run build` completes without errors  
✅ **3D Elements**: Three.js canvas loads and renders  
✅ **Animations**: Framer Motion transitions work smoothly  
✅ **Lottie**: Vector animations load and play  
✅ **Theme Toggle**: Dark/light mode persists in localStorage  
✅ **Contact Form**: Form submission shows success animation  
✅ **Responsive**: Layout adapts to different screen sizes  
✅ **Performance**: No console errors or warnings  

## 📄 License

MIT License - feel free to use this portfolio template for your own projects.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

---

**Built with ❤️ and lots of ☕**