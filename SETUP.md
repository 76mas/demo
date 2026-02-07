# 🚀 Quick Setup Guide

## Step 1: Dependencies ✅

Already installed:

- Next.js 16.1.6
- Tailwind CSS 4
- Framer Motion
- Lucide React
- Ant Design Icons

## Step 2: Add Your 3D Model 📦

**IMPORTANT**: You need to add a 3D model file to see the AR functionality work.

1. Download a free 3D model (GLB format):
   - **Sketchfab**: https://sketchfab.com/3d-models?features=downloadable&sort_by=-likeCount
   - **Poly Pizza**: https://poly.pizza/
2. Place the downloaded `.glb` file in: `public/image/3d.glb`

### Quick Test Model

For testing, you can use this free sofa model:
https://sketchfab.com/3d-models/sofa-chair-free-download-f0b8e8f7e9d64e8a9c8b0f5e8e8e8e8e

## Step 3: Run the Project 🏃‍♂️

```bash
# Development server is already running at:
http://localhost:3000

# If not running, start with:
npm run dev
```

## Step 4: Test the Features 🧪

### Desktop Testing:

1. Open http://localhost:3000
2. Scroll to "Featured Products"
3. Click "View in 3D & AR" on any product
4. Interact with the 3D model using mouse controls

### Mobile Testing (for AR):

1. Deploy to Vercel or use ngrok:
   ```bash
   npx ngrok http 3000
   ```
2. Open the ngrok URL on your phone
3. Click "View in 3D & AR"
4. Grant camera permissions
5. Point at a flat surface and tap to place

## Step 5: Customize 🎨

### Change Product Information:

Edit `src/app/page.js` - lines 10-35 (products array)

### Change Colors:

Edit `src/app/globals.css` - custom color variables

### Change Text:

Edit `src/app/page.js` - all Arabic text is in this file

## Common Issues & Solutions 🔧

### Issue: 3D model not loading

**Solution**: Make sure the file is named exactly `3d.glb` and is in `public/image/`

### Issue: AR not working

**Solution**: AR only works on mobile devices (Android Chrome or iOS Safari) and requires HTTPS

### Issue: Port 3000 in use

**Solution**:

```bash
npm run dev -- -p 3001
```

### Issue: Build errors

**Solution**:

```bash
rm -rf .next
npm run dev
```

## File Structure Overview 📁

```
src/
├── app/
│   ├── page.js          ← Main landing page (EDIT THIS)
│   ├── layout.js        ← Root layout with RTL
│   ├── globals.css      ← Styles (EDIT COLORS HERE)
│   └── ar/
│       └── page.js      ← Dedicated AR page
└── components/
    └── ARViewer.js      ← AR viewer logic (DON'T EDIT)

public/
└── image/
    └── 3d.glb          ← ADD YOUR 3D MODEL HERE
```

## Next Steps 🎯

1. ✅ Add your 3D model to `public/image/3d.glb`
2. ✅ Test on desktop at http://localhost:3000
3. ✅ Customize products and colors
4. ✅ Deploy to Vercel for mobile AR testing
5. ✅ Add more products and features

## Deployment 🌐

### Deploy to Vercel (Easiest):

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts
```

Your site will be live at: `https://your-project.vercel.app`

## Need Help? 💬

- Check the main README.md for detailed documentation
- Review the code comments in each file
- Test on different devices

---

**You're all set! 🎉**

Open http://localhost:3000 and enjoy your luxury furniture AR experience!
