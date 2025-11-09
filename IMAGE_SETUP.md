# Image Setup Guide

## Adding Your Profile Image

The portfolio has been designed with an image placeholder that will automatically show a placeholder if the image is not found. Here's how to add your image:

### Profile Image

**Location**: `public/assets/image.jpg`

- Place your profile photo here
- This image will be used in both the Hero section and About section
- Recommended size: 800x800px or larger (square format works best)
- Formats: JPG, PNG, or WebP
- The image will be automatically cropped to fit the container

### Steps to Add Image:

1. **Prepare your image**:
   - Resize it to at least 800x800px
   - Optimize it for web (use tools like TinyPNG or Squoosh)
   - Save it as `image.jpg`

2. **Add to assets folder**:
   ```
   public/
     └── assets/
         └── image.jpg  (Your profile photo)
   ```

3. **File structure**:
   ```
   public/
     ├── assets/
     │   └── image.jpg
     └── vite.svg
   ```

### Image Fallback

If the images are not found, the portfolio will automatically show:
- A camera emoji (📸)
- Text saying "Your Photo"

This ensures the portfolio looks good even without images initially.

### Image Optimization Tips

1. **File Size**: Keep images under 500KB each
2. **Format**: Use JPG for photos, PNG for graphics with transparency
3. **Resolution**: 800x800px is sufficient for most displays
4. **Aspect Ratio**: Square (1:1) works best for the design

### Alternative Image Paths

If you want to use a different image name or location, update the image paths in:
- `src/components/Hero.jsx` (line 67): Change `/assets/image.jpg`
- `src/components/About.jsx` (line 85): Change `/assets/image.jpg`

For example:
```jsx
// In Hero.jsx and About.jsx
<img src="/assets/my-photo.jpg" alt="Shivani" />
```

## Quick Start

1. Get your professional photo ready
2. Resize it to 800x800px (square format recommended)
3. Save it as `image.jpg`
4. Place it in the `public/assets/` folder
5. Run `npm run dev` to see it in action!
