# Hansvi Diaries — Next.js Website

Live: https://hansvidiaries.vitabletech.in/  
Model portfolio: https://hansvidiaries.vitabletech.in/model/  
Instagram: https://www.instagram.com/hansvidiaries/  
YouTube: https://www.youtube.com/@hansvidiaries

Next.js App Router with a static export for GitHub Pages. The custom domain remains in `public/CNAME`.

The interface is photo-first and dependency-light: responsive navigation, keyboard-accessible gallery/lightbox, reduced-motion support, intrinsic image sizing, structured metadata, sitemap and robots output are all included.

## Add future model photos (easy)
1. Optimize photo to max ~1000px wide JPG (~150KB), name it `hansvi-baby-model-15.jpg` (next number; 11 removed 2026-12-27).
2. Put it in `public/images/model/`.
3. Add one line in `data/photos.js` with src, width, height, descriptive alt text, tag (Studio/Natural), and title.
4. Run `npm run build` and deploy the `out/` folder to GitHub Pages (main branch root), keeping `CNAME` and `.nojekyll`.

## Develop
```bash
npm install
npm run dev
npm run build   # static export in out/
```

Parent-managed baby diary. Brand/model enquiry via Instagram DM @hansvidiaries.
Powered by [VitableTech.in](https://vitabletech.in/)
