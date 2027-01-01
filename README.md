# SparkWave Digital Media portfolio

Static website. There is no React, TypeScript, package.json or build step, so there is no index.tsx. The site is plain HTML, CSS and JavaScript. Three.js and GSAP load from the cdnjs CDN.

## Deploy with GitHub and Vercel
1. Put the contents of this folder in a GitHub repository (`index.html` and `assets/` at the repository root).
2. In Vercel choose "Add New Project", import the repository, leave Framework Preset as "Other", leave Build Command and Output Directory empty, and deploy.

## Folders
- `index.html`: the complete site. It loads images from `assets/` by relative path, so keep the `assets` folder next to it.
- `assets/brands`, `assets/people`, `assets/works`, `assets/screens`: every image the site uses (53 files).
- `single-file-alternative/index.html`: the same site with all images embedded inside one file (about 12MB). Use it only if you want to upload a single file without `assets/`.
- `source/`: the separate source parts that the site was built from (`a.html` styles, `b.html` page markup, the `.js` parts, `build.py`).

## Editing content
- Portfolio projects, brand logos, people photos and highlighted works: `source/sc-data.js`.
- Service screen images (both the 3D showcase and the service cards): the `SERVICE_IMAGES` list in `source/art2.js`.
- Contact links: the `CONFIG` block at the top of `source/c.js`.
- After editing, run `python3 build.py` from the `source` folder to rebuild `../index.html`. Note that the rebuilt file needs the doctype and viewport line (`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">`) added at the very top.
