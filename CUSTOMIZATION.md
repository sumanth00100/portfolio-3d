# Portfolio Customization Guide

This guide shows you how to customize and update your portfolio with your own content.

## 🎨 Quick Customization Checklist

### ✅ Already Completed

- [x] Personal information (Name, title, tagline)
- [x] Contact details (Email, GitHub, LinkedIn)
- [x] Professional experience (CrossCountry Mortgage)
- [x] Skills updated for your tech stack
- [x] Core projects added (Loan Audit Portal, etc.)

### 📋 Additional Customization Options

## 1. Add Your Profile Photo

Replace the placeholder in `src/views/About.vue`:

```vue
<!-- Find this section around line 11 -->
<div class="profile-image">
  <img src="/path-to-your-photo.jpg" alt="Sumanth Reddy" />
</div>
```

**Steps:**

1. Add your photo to `public/` folder (e.g., `public/profile.jpg`)
2. Update the image src: `src="/profile.jpg"`
3. Remove the `image-placeholder` div

## 2. Update Your Resume

Replace the placeholder PDF:

```bash
# Add your resume to the public folder
cp ~/Downloads/your-resume.pdf public/resume.pdf
```

## 3. Add Real Project Screenshots

Update project images in `src/data/projects.ts`:

```typescript
{
  id: '1',
  title: 'Loan Audit Portal',
  image: '/screenshots/loan-audit.png', // Add your screenshot to public/screenshots/
  // ... rest of project
}
```

**Steps:**

1. Create `public/screenshots/` folder
2. Add your project screenshots
3. Update the `image` field in each project

## 4. Add More Projects

Edit `src/data/projects.ts`:

```typescript
export const projects: Project[] = [
  // ... existing projects
  {
    id: "7",
    title: "Your New Project",
    description: "Description of what you built",
    image: "https://images.unsplash.com/photo-xxx",
    tags: ["Vue 3", "TypeScript", "Other Tech"],
    github: "https://github.com/sumanth00100/project",
    link: "https://your-demo.com", // optional
    featured: false, // set to true for top 3
  },
];
```

## 5. Update Timeline/Experience

Edit `src/data/timeline.ts` to add more experience:

```typescript
{
  year: '2021 - 2022',
  title: 'Previous Role',
  company: 'Previous Company',
  description: 'What you did there',
  type: 'work', // or 'education' or 'achievement'
}
```

## 6. Adjust Skills

Edit `src/data/skills.ts`:

```typescript
// Add new skills
{ name: 'AWS', category: 'tools', level: 4 },
{ name: 'Python', category: 'backend', level: 3 },

// Update skill levels (1-5)
{ name: 'Vue 3', category: 'frontend', level: 5 },
```

## 7. Switch Hero Animation

Choose between two 3D hero styles in `src/views/Home.vue`:

**Option A: Code-to-UI (Current)**

```vue
import CodeToUIHero from '../components/CodeToUIHero.vue';
<CodeToUIHero />
```

**Option B: Orb with Particles**

```vue
import ThreeHero from '../components/ThreeHero.vue';
<ThreeHero />
```

## 8. Customize Colors

Edit `src/style.css` to change the color scheme:

```css
:root {
  --primary-color: #42b883; /* Vue green - change to your color */
  --secondary-color: #35a372;
  --bg-dark: #0a0a0a;
}
```

**Popular color options:**

- Blue: `#3b82f6`
- Purple: `#8b5cf6`
- Orange: `#f97316`
- Pink: `#ec4899`

## 9. Add Certifications/Education

In `src/data/timeline.ts`, add achievements:

```typescript
{
  year: '2024',
  title: 'AWS Certified Developer',
  description: 'Obtained AWS certification',
  type: 'achievement',
}
```

## 10. Customize Meta Tags (SEO)

Edit `index.html`:

```html
<head>
  <title>Sumanth Reddy | Frontend-Focused Full-Stack Engineer</title>
  <meta
    name="description"
    content="Portfolio of Sumanth Reddy - Vue/React engineer focused on performance and UX"
  />
  <meta property="og:title" content="Sumanth Reddy Portfolio" />
  <meta property="og:image" content="/profile.jpg" />
</head>
```

## 11. Add Analytics (Optional)

Add Google Analytics in `index.html`:

```html
<head>
  <!-- ... other tags ... -->
  <!-- Google Analytics -->
  <script
    async
    src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  ></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      dataLayer.push(arguments);
    }
    gtag("js", new Date());
    gtag("config", "GA_MEASUREMENT_ID");
  </script>
</head>
```

## 12. Deploy Your Portfolio

### Option A: Netlify (Recommended)

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect your repo
5. Build command: `npm run build`
6. Publish directory: `dist`

### Option B: Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy (auto-detects Vite settings)

### Option C: GitHub Pages

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
"deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

## 🎯 Testing Your Changes

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📱 Mobile Testing

Test on different devices:

- Chrome DevTools (F12 → Toggle device toolbar)
- Your actual phone
- Browser at different widths

## 🐛 Common Issues

### Issue: Images not loading

- Ensure images are in `public/` folder
- Use path like `/image.jpg` (leading slash)
- Or use full URLs

### Issue: Colors not updating

- Hard refresh: `Cmd + Shift + R` (Mac) or `Ctrl + Shift + R` (Windows)
- Clear browser cache

### Issue: Changes not showing

- Check if dev server is running
- Look for errors in browser console (F12)

## 📚 Learn More

- [Vue 3 Documentation](https://vuejs.org)
- [Three.js Documentation](https://threejs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

Need help? Check the console for errors or refer to the main README.md
