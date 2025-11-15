# 🚀 Quick Start Guide - 3D Car Company Website

## Getting Started in 3 Steps

### Step 1: Navigate to Project
```bash
cd car-company-3d
```

### Step 2: Install Dependencies (if not already done)
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm start
```

The website will automatically open in your browser at **http://localhost:3000**

## 🎮 How to Use the Website

### Interactive 3D Car
- **Rotate**: Click and drag on the car
- **Zoom**: Scroll up/down or pinch on mobile
- **Pan**: Disabled for better UX (car stays centered)

### Color Customization
- Click any color button on the right panel
- Watch the car change color in real-time
- 6 colors available: Blue, Red, Black, White, Silver, Green

### Navigation
- Use the top menu to jump to sections
- Scroll naturally through the page
- All links are functional

## 📦 Available Scripts

### `npm start`
Runs the app in development mode at http://localhost:3000

### `npm run build`
Creates an optimized production build in the `build` folder

### `npm test`
Launches the test runner

## 🎨 Customization Tips

### Change Car Colors
Edit the `colors` array in `src/App.js`:
```javascript
const colors = [
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Red', value: '#ef4444' },
  // Add more colors here
];
```

### Modify 3D Car
The car geometry is in the `CarModel` component in `src/App.js`. Adjust:
- `boxGeometry args` for dimensions
- `position` for placement
- `meshStandardMaterial` for appearance

### Update Styling
All styles are in `src/App.css`. Modify:
- Colors and gradients
- Spacing and layouts
- Animations and transitions

### Change Content
Update text, features, and specs directly in `src/App.js`

## 🌐 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop the 'build' folder to Netlify
```

### Deploy to GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json: "homepage": "https://yourusername.github.io/car-company-3d"
npm run build
npm run deploy
```

## 🐛 Troubleshooting

### Issue: 3D model not showing
- Check browser WebGL support
- Clear browser cache
- Try a different browser (Chrome recommended)

### Issue: Slow performance
- Close other browser tabs
- Reduce browser zoom level
- Check GPU acceleration is enabled

### Issue: Build warnings
- Source map warnings are normal and don't affect functionality
- Run `npm audit fix` for dependency updates

## 📱 Browser Support

- ✅ Chrome (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ IE11 (Not supported)

## 💡 Pro Tips

1. **Best Performance**: Use Chrome for optimal 3D rendering
2. **Mobile Testing**: Use Chrome DevTools device emulation
3. **Color Testing**: Try all 6 colors to see the smooth transitions
4. **3D Interaction**: Drag slowly for smooth rotation
5. **Screenshots**: The car looks great from all angles!

## 📞 Need Help?

- Check the main README.md for detailed documentation
- Review the PROJECT_SUMMARY.md for feature overview
- Inspect the code - it's well-commented and organized

## 🎉 Enjoy!

You now have a fully functional, beautiful 3D car company website. Customize it, deploy it, and make it your own!

---

**Happy Coding! 🚗✨**
