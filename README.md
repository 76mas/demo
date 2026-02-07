# 🏛️ LuxDecor - Luxury Furniture Landing Page with AR

A modern, high-end landing page for a luxury furniture company featuring **3D Augmented Reality (AR)** product previews. Built with Next.js, Tailwind CSS, Framer Motion, and Google's model-viewer.

## ✨ Features

### 🎨 Design

- **Premium Luxury Design**: Slate, Charcoal, and Gold color scheme
- **RTL Support**: Full Arabic language support with right-to-left layout
- **Smooth Animations**: Framer Motion for elegant entrance and interaction animations
- **Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Modern UI/UX**: Glassmorphism, gradients, and micro-interactions

### 🚀 Sections

1. **Hero Section**: Elegant typography with animated background and CTA
2. **Featured Products**: Grid of 4 furniture items (Sofa, Dining Table, Bed, Office Chair)
3. **AR Integration**: Full 3D/AR viewer with Google model-viewer
4. **Footer**: Branded footer with copyright information

### 📱 AR Capabilities

- **3D Model Viewing**: Interactive 3D models with camera controls
- **Augmented Reality**: Place furniture in your real space using AR
- **Platform Support**:
  - Android: Chrome + ARCore (Scene Viewer)
  - iOS: Safari + ARKit (Quick Look)
  - Desktop: WebXR
- **Auto-placement**: Automatic surface detection
- **Realistic Shadows**: Dynamic lighting and shadows
- **Interactive Controls**: Rotate, zoom, and pan

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React, Ant Design Icons
- **3D/AR**: Google model-viewer 3.5.0
- **Fonts**: Tajawal (Arabic), Google Fonts

## 📦 Installation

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

## 📁 Project Structure

```
demo/
├── public/
│   └── image/
│       ├── 3d.glb          # Your 3D model file (add this)
│       └── README.md       # 3D model instructions
├── src/
│   ├── app/
│   │   ├── ar/
│   │   │   └── page.js     # Dedicated AR viewer page
│   │   ├── globals.css     # Global styles
│   │   ├── layout.js       # Root layout with RTL
│   │   └── page.js         # Main landing page
│   └── components/
│       └── ARViewer.js     # AR viewer component
├── package.json
└── README.md
```

## 🎯 Usage

### Adding Your 3D Model

1. **Get a 3D Model**:
   - Download from [Sketchfab](https://sketchfab.com/)
   - Use [Poly Pizza](https://poly.pizza/)
   - Purchase from [TurboSquid](https://www.turbosquid.com/)

2. **Prepare the Model**:
   - Format: GLB (GLTF Binary)
   - Size: < 5MB recommended
   - Ensure textures are embedded

3. **Add to Project**:
   - Place the file in `public/image/`
   - Rename to `3d.glb`

### Customizing Products

Edit `src/app/page.js` to modify the products array:

```javascript
const products = [
  {
    id: 1,
    name: "أريكة فاخرة",
    nameEn: "Luxury Sofa",
    icon: Sofa,
    price: "15,000 ريال",
    description: "أريكة مصنوعة من الجلد الإيطالي الفاخر",
  },
  // Add more products...
];
```

### Customizing Colors

Edit `src/app/globals.css` to change the color scheme:

```css
/* Change gold accent colors */
--color-primary: #f59e0b;
--color-primary-dark: #d97706;

/* Change background colors */
--color-bg-primary: #0f172a;
--color-bg-secondary: #1e293b;
```

## 🌐 Pages

- **`/`** - Main landing page with hero and products
- **`/ar`** - Direct access to AR viewer

## 📱 AR Testing

### On Mobile (Recommended)

1. Deploy to Vercel/Netlify or use ngrok for local testing
2. Open on your phone (Android Chrome or iOS Safari)
3. Click "View in 3D & AR" on any product
4. Grant camera permissions
5. Point at a flat surface (table, floor)
6. Tap to place the 3D model

### On Desktop

- Use Chrome/Edge with WebXR support
- 3D viewing works, AR requires compatible hardware

## 🎨 Design Features

### Animations

- **Hero Section**: Fade-in with slide-up animation
- **Products Grid**: Staggered entrance animations
- **Hover Effects**: Scale, glow, and gradient transitions
- **Scroll Indicator**: Animated scroll prompt

### Typography

- **Arabic Font**: Tajawal (300, 400, 500, 700, 900)
- **Headings**: Bold gradient text
- **Body**: Light slate colors for readability

### Color Palette

- **Primary**: Gold (#f59e0b, #d97706)
- **Background**: Slate (#0f172a, #1e293b, #334155)
- **Text**: Slate (#f1f5f9, #e2e8f0, #cbd5e1)
- **Accents**: Amber gradients

## 🔧 Configuration

### Next.js Config

The project uses Next.js 16 with Turbopack for faster builds.

### Tailwind CSS

Tailwind CSS 4 is configured with custom colors and animations.

### Model Viewer

Google's model-viewer is loaded via CDN in the ARViewer component.

## 📝 SEO

The site includes:

- Arabic meta tags
- Open Graph tags
- Semantic HTML
- Descriptive titles and descriptions

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build
npm run build

# Deploy the .next folder
```

### Custom Server

```bash
# Build
npm run build

# Start
npm start
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues or questions, please open an issue on GitHub.

---

**Built with ❤️ for luxury furniture experiences**

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Model Viewer](https://modelviewer.dev/)
- [WebXR](https://immersiveweb.dev/)

## 🌟 Credits

- **Design Inspiration**: Modern luxury e-commerce sites
- **Icons**: Lucide React, Ant Design
- **Fonts**: Google Fonts (Tajawal)
- **3D Technology**: Google model-viewer
