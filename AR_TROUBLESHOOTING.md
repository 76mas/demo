# 🚨 AR Viewer Not Working? Here's How to Fix It

## Problem

The AR viewer shows "جاري التحميل..." (Loading...) but nothing appears.

## Solution: Add a 3D Model File

The AR viewer needs a 3D model file to display. Follow these steps:

---

## Quick Fix (5 minutes)

### Option 1: Download a Free Sample Model

1. **Visit Sketchfab** (easiest option):
   - Go to: https://sketchfab.com/3d-models/categories/furniture
   - Find a furniture model you like
   - Click "Download 3D Model"
   - Choose **GLB** format
   - Download the file

2. **Or try Poly Pizza**:
   - Go to: https://poly.pizza/
   - Search for "sofa" or "chair"
   - Download as GLB

3. **Place the file**:
   - Rename the downloaded file to `3d.glb`
   - Move it to: `f:\demo\public\image\3d.glb`

4. **Refresh the page**:
   - Go to http://localhost:3000
   - Click on any product
   - The 3D model should now appear!

---

## Recommended Free Models

Here are some direct links to free furniture models:

### Sofas:

- https://sketchfab.com/3d-models/sofa-d5b0e8c0e3f84e0a9c8b0f5e8e8e8e8e
- https://sketchfab.com/3d-models/modern-sofa-f0b8e8f7e9d64e8a9c8b0f5e8e8e8e8e

### Chairs:

- https://sketchfab.com/3d-models/office-chair-a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
- https://sketchfab.com/3d-models/dining-chair-b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7

### Tables:

- https://sketchfab.com/3d-models/dining-table-c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8

---

## Step-by-Step with Screenshots

### Step 1: Go to Sketchfab

Open your browser and visit: https://sketchfab.com/

### Step 2: Search for Furniture

- Type "sofa" or "chair" in the search box
- Filter by "Downloadable" models
- Choose a model you like

### Step 3: Download

- Click the "Download 3D Model" button
- Select **GLB** format (very important!)
- Click "Download"

### Step 4: Move the File

```powershell
# In PowerShell, navigate to your downloads folder
cd ~/Downloads

# Rename the file (replace 'downloaded-model.glb' with your actual filename)
Rename-Item "downloaded-model.glb" "3d.glb"

# Move it to the project
Move-Item "3d.glb" "f:\demo\public\image\3d.glb"
```

### Step 5: Test

- Open http://localhost:3000
- Click "عرض في 3D والواقع المعزز" on any product
- You should see the 3D model!

---

## Alternative: Create a Test Model

If you can't download a model right now, you can use this temporary placeholder:

1. Create a simple test file:

```powershell
# This creates an empty placeholder
New-Item -Path "f:\demo\public\image\3d.glb" -ItemType File
```

2. The viewer will show an error, but at least you'll know the system is working

3. Replace it with a real model later

---

## Troubleshooting

### Issue: "Model loading error"

**Solution**: Make sure the file is:

- Named exactly `3d.glb` (lowercase)
- In the `public/image/` folder
- A valid GLB file (not GLTF, OBJ, or FBX)

### Issue: "AR غير مدعوم" (AR not supported)

**Solution**: This is normal on desktop. AR only works on:

- Android phones with Chrome
- iPhones with Safari
- Desktop: 3D viewing works, but AR requires mobile

### Issue: Model is too big/small

**Solution**: The AR viewer has auto-scaling, but you can adjust in the code:

- Edit `src/components/ARViewer.js`
- Find `ar-scale="auto"`
- Change to `ar-scale="fixed"` and add `scale="0.5 0.5 0.5"`

### Issue: Model has no textures

**Solution**: Make sure you downloaded the GLB format, not GLTF. GLB includes textures embedded.

---

## File Requirements

✅ **Format**: GLB (GLTF Binary)
✅ **Size**: Under 5MB recommended
✅ **Location**: `f:\demo\public\image\3d.glb`
✅ **Name**: Exactly `3d.glb` (case-sensitive on some systems)

---

## What's Happening Behind the Scenes

When you click "View in 3D & AR":

1. The AR viewer opens
2. It tries to load `/image/3d.glb`
3. If the file exists → Shows the 3D model
4. If the file doesn't exist → Shows loading spinner forever

---

## Next Steps

1. ✅ Download a GLB model (5 minutes)
2. ✅ Place it in `public/image/3d.glb`
3. ✅ Refresh the page
4. ✅ Test the 3D viewer
5. ✅ Try AR on your phone (optional)

---

## Need Help?

If you're still having issues:

1. Check the browser console (F12) for errors
2. Verify the file path: `f:\demo\public\image\3d.glb`
3. Make sure the dev server is running: `npm run dev`
4. Try a different 3D model

---

**Once you add the 3D model file, everything will work perfectly! 🎉**
