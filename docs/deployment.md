# Deployment Guide

This guide covers deployment instructions for the static worst-UI game.

## Platform Recommendation
The project is built entirely on static vanilla HTML/JS, and can be hosted on **Netlify** or **GitHub Pages**.

---

## Deploying to Netlify

1. Link your repository in Netlify or use the Netlify CLI:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=.
   ```
2. The project directory requires no build command. Set the build parameters:
   - **Build command**: (Leave empty)
   - **Publish directory**: `.`
3. Click **Deploy**.
