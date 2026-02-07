# 3D Model Placeholder

This directory should contain your 3D model file.

## Required File:

- **3d.glb** - Your 3D furniture model in GLB format

## How to add your 3D model:

1. Place your `.glb` file in this directory (`public/image/`)
2. Rename it to `3d.glb` or update the path in `src/components/ARViewer.js`

## Where to get 3D models:

- **Sketchfab**: https://sketchfab.com/
- **Poly Pizza**: https://poly.pizza/
- **TurboSquid**: https://www.turbosquid.com/
- **CGTrader**: https://www.cgtrader.com/

## Model Requirements for AR:

- Format: GLB (GLTF Binary)
- Size: Recommended < 5MB for optimal mobile performance
- Textures: Embedded in the GLB file
- Scale: Appropriate real-world dimensions

## Testing:

You can test with any GLB model from the sources above. Just download and place it here as `3d.glb`.
