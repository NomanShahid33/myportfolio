# Deployment Guide

Your portfolio is ready to be deployed! Here are the easiest ways to get it online for free.

## Option 1: Netlify (Recommended - Easiest)

1.  **Sign Up/Log In**: Go to [netlify.com](https://www.netlify.com/) and sign up (you can use your GitHub account).
2.  **Add New Site**: Click **"Add new site"** > **"Deploy manually"**.
3.  **Drag and Drop**:
    *   Locate the `dist` folder in your project directory:
        `c:\Users\Noman\Downloads\daily budget\try\dist`
    *   Drag and drop the entire `dist` folder into the upload area on Netlify.
4.  **Done!**: Netlify will give you a live URL (e.g., `random-name.netlify.app`). You can change this name in "Site settings".

## Option 2: Vercel

1.  **Sign Up/Log In**: Go to [vercel.com](https://vercel.com/).
2.  **Install CLI** (Optional but easy):
    *   Open your terminal and run: `npm i -g vercel`
    *   Run: `vercel`
    *   Follow the prompts (Accept defaults).
3.  **Web Dashboard**:
    *   Alternatively, push your code to GitHub.
    *   Import the repository in Vercel.
    *   Vercel will detect it's a Vite project and deploy it automatically.

## Pre-Deployment Checklist (Completed)

- [x] **Content**: All sections (Hero, About, Experience, Projects, Certifications, Awards) are updated.
- [x] **Images**: Profile picture is integrated.
- [x] **Contact**: "Say Hello" button works (Gmail/Copy fallback).
- [x] **Build**: `npm run build` passes successfully.
