# 🌸 NJK Crochet & Craft - Flower Bouquet Website

Beautiful, responsive, and animated flower bouquet website for NJK Crochet and Craft. Built with React, Tailwind CSS, and Vite.

## Features

✨ **Beautiful Design**
- Pastel color palette with dark accents
- Smooth animations and transitions
- Fully responsive (mobile, tablet, desktop)

🎨 **Components**
- Sticky navigation header
- Hero section with floating particles
- About section with stats
- Collections showcase with 6 curated bouquets
- Creative process timeline
- Contact form
- Footer with links

🚀 **Performance**
- Fast loading with Vite
- Optimized animations
- Smooth scrolling
- Modern CSS utilities with Tailwind

## Project Structure

```
njk-flower-boutique/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header
│   │   ├── Hero.jsx            # Hero section
│   │   ├── About.jsx           # About & story
│   │   ├── Collections.jsx     # Product collections
│   │   ├── Process.jsx         # Creative process
│   │   ├── Contact.jsx         # Contact form
│   │   └── Footer.jsx          # Footer
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html                  # HTML template
├── package.json                # Dependencies
├── vite.config.js              # Vite config
├── tailwind.config.js          # Tailwind config
└── postcss.config.js           # PostCSS config
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The website will open automatically at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

Production files will be in the `dist/` folder.

### 4. Preview Production Build

```bash
npm run preview
```

## Customization

### Colors
Edit `tailwind.config.js` to modify the pastel color palette:
- `blush`: #FFE4E1
- `rose-light`: #FFD7E0
- `lavender`: #E6D5FF
- `mint`: #D4F1E4
- `peach`: #FFE5CC
- And more...

### Content
Edit component files in `src/components/` to update:
- Business information
- Product collections
- Contact details
- Social media links

### Fonts
Currently using:
- Display: Playfair Display
- Body: Poppins

Change in `tailwind.config.js` fontFamily section.

## Animations

The website includes several custom animations:
- `bloom`: Rotating scale animation
- `float-gentle`: Floating particles effect
- `fadeInUp`: Element fade-in from bottom
- `slideInLeft`: Element slide-in from left
- `sway`: Gentle swaying motion
- `shimmer`: Opacity shimmer effect

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Technologies Used

- **React 18**: UI framework
- **Vite**: Build tool
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing
- **Autoprefixer**: Vendor prefixes

## Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`

### Deploy to GitHub Pages
```bash
npm run build
# Upload dist folder to gh-pages branch
```

## Tips for Success

1. **Performance**: Keep animations smooth and CSS-only where possible
2. **Mobile First**: Test on mobile devices regularly
3. **Accessibility**: Ensure good color contrast and keyboard navigation
4. **Content**: Keep product descriptions short and compelling
5. **Images**: Consider adding actual product images to collections

## Future Enhancements

- [ ] Add shopping cart functionality
- [ ] Implement product filtering
- [ ] Add customer reviews/testimonials slider
- [ ] Create blog section
- [ ] Add photo gallery
- [ ] Implement online ordering system
- [ ] Add customer account system
- [ ] Create admin dashboard

## License

All rights reserved © 2024 NJK Crochet & Craft

## Support

For questions or issues, reach out to: hello@njkcrochet.com

---

**Made with 💐 and passion in every petal**
