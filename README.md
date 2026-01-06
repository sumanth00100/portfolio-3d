# Sumanth Reddy - Portfolio Website

A modern, interactive portfolio website showcasing my work as a Frontend-Focused Full-Stack Software Engineer. Built with Vue 3, TypeScript, Vite, and Three.js featuring an animated "Code-to-UI" hero scene.

## 👨‍💻 About

**Sumanth Reddy**  
Frontend-Focused Full-Stack Software Engineer  
_Vue/React engineer focused on performance, UX, and reliable integrations_

Frontend-focused engineer at CrossCountry Mortgage building mortgage and internal business portals. Strong in Vue 3 + TypeScript, reusable component design, and integrating APIs/microservices. Experienced in debugging production issues, collaborating with QA/API teams, and improving test automation.

## ✨ Features

- **3D Hero Scene**: Two options available:
  - **CodeToUIHero** (default): Animated code symbols that assemble into a wireframe UI - perfect for showcasing frontend development
  - **ThreeHero**: Animated orb with particles and parallax effects
- **Modern UI**: Clean, professional design with smooth animations
- **Responsive**: Mobile-first design that works on all devices
- **Accessible**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Performance Optimized**: Capped pixel ratio, paused rendering when hidden, proper cleanup
- **Multiple Routes**:
  - **Home**: 3D hero + skills showcase + featured projects
  - **Projects**: Filterable project cards
  - **About**: Professional timeline + resume download
  - **Contact**: Validated contact form with mailto fallback

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 Customization

### Switch Hero Components

You can switch between the two 3D hero animations:

**CodeToUIHero** (Current - Code-to-UI transformation):

```vue
// In src/views/Home.vue import CodeToUIHero from
'../components/CodeToUIHero.vue';
<CodeToUIHero />
```

**ThreeHero** (Orb with particles):

```vue
// In src/views/Home.vue import ThreeHero from '../components/ThreeHero.vue';
<ThreeHero />
```

### Update Personal Information

1. **Home Page** (`src/views/Home.vue`): Name and tagline are already set
2. **Contact Info** (`src/views/Contact.vue`): Email, GitHub, LinkedIn are configured
3. **Timeline** (`src/data/timeline.ts`): Work experience is updated
4. **Skills** (`src/data/skills.ts`): Skills are customized for your tech stack
5. **Projects** (`src/data/projects.ts`): Featured projects are added

### Setup Email for Contact Form (Recommended)

The contact form currently uses a mailto link. For a better user experience with direct email sending:

1. Follow the [EmailJS Setup Guide](./EMAILJS_SETUP.md)
2. Get your EmailJS credentials (free - 200 emails/month)
3. Update the credentials in `src/views/Contact.vue`
4. Uncomment the EmailJS code block

**Takes 5-10 minutes to setup!**

### Add Your Own Projects

Edit `src/data/projects.ts` and add your personal/side projects with:

- Project title, description
- Technologies used (tags)
- GitHub repo link
- Live demo link (if available)
- Set `featured: true` for top 3 projects

### Replace Resume

Replace `public/resume.pdf` with your actual resume file.

### Update Profile Image

In `src/views/About.vue`, replace the SVG placeholder with an actual image:

```vue
<img src="/path-to-your-image.jpg" alt="Your Name" />
```

## 🎨 Tech Stack

- **Vue 3**: Progressive JavaScript framework
- **TypeScript**: Type-safe development
- **Vite**: Next-generation frontend tooling
- **Three.js**: 3D graphics library
- **Vue Router**: Official routing library

## 🎯 Performance Features

- Device pixel ratio capped at 2 for better performance
- Rendering paused when tab is hidden
- Proper Three.js resource cleanup on component unmount
- Code splitting with lazy-loaded routes
- Optimized 3D scene with manageable particle count

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus states on interactive elements
- Reduced motion support for users with motion sensitivity

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

Built with ❤️ using Vue 3 + Vite + Three.js
