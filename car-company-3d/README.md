# 🚗 Velocity Motors - 3D Car Company Website

A stunning, modern 3D website for a car company built with React and Three.js. Features an interactive 3D car model with real-time color customization, smooth animations, and a beautiful responsive design.

## ✨ Features

- **Interactive 3D Car Model**: Fully rotatable and zoomable 3D car built with Three.js
- **Real-time Color Customization**: Choose from 6 different car colors with live preview
- **Smooth Animations**: Elegant transitions and hover effects throughout
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with gradient effects and glassmorphism
- **Performance Optimized**: Efficient rendering with React Three Fiber

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd car-company-3d
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and visit:
```
http://localhost:3000
```

## 🎨 Customization

### Changing Car Colors

The color palette can be customized in `src/App.js`:

```javascript
const colors = [
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Red', value: '#ef4444' },
  // Add more colors here
];
```

### Modifying the 3D Car Model

The car geometry is defined in the `CarModel` component in `src/App.js`. You can:
- Adjust dimensions by changing the `args` in `boxGeometry`
- Modify materials by updating `meshStandardMaterial` properties
- Add more details by creating additional mesh components

### Styling

All styles are in `src/App.css`. The design uses:
- CSS Grid for layouts
- Flexbox for component alignment
- CSS gradients for modern effects
- Backdrop filters for glassmorphism

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🛠️ Technologies Used

- **React** - UI framework
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers for React Three Fiber
- **CSS3** - Styling with modern features

## 🎯 Key Components

- `CarModel` - 3D car geometry and materials
- `Scene` - 3D scene setup with lighting and camera
- `App` - Main application with UI and controls

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📄 License

This project is open source and available under the MIT License.

## 🎨 Design Features

- **Gradient Backgrounds**: Modern gradient color schemes
- **Glassmorphism**: Frosted glass effect on UI elements
- **Smooth Transitions**: All interactions have smooth animations
- **Responsive Grid**: Adapts to all screen sizes
- **Interactive 3D**: Full orbit controls for the car model

## 💡 Tips

- Use mouse/trackpad to rotate the car
- Scroll to zoom in/out
- Click color swatches to change car color in real-time
- All interactions are smooth and responsive

Enjoy building with Velocity Motors! 🚗✨
