#!/bin/bash
set -e

echo "=== Initializing standalone git repo for Faiza Beauty Saloon ==="

# Set user config
git config user.name "Faiza Faisal"
git config user.email "faizafaisal786@github.com"

echo "--- Staging all files ---"
git add .

echo "--- Creating commit ---"
git commit -m "feat: Complete premium Faiza Beauty Saloon website

- Full-screen hero with Framer Motion animations
- All 80+ services with prices & category filter tabs
- Masonry gallery with lightbox & category filters
- About page: story, mission, vision, why choose us
- Contact page: booking form, WhatsApp CTA, OpenStreetMap
- Sticky animated Navbar (transparent to glass on scroll)
- Luxury dark footer with social media links
- Floating WhatsApp button on all pages
- Playfair Display + Poppins fonts via next/font/google
- Full TypeScript — zero errors
- Tailwind CSS v4 + Framer Motion v11 + React Icons v5
- Unsplash royalty-free images via next/image
- Complete SEO metadata with OpenGraph tags

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>"

echo "--- Setting remote ---"
git remote add origin https://github.com/faizafaisal786/faiza-beauty-salon.git

echo "--- Pushing to GitHub ---"
git branch -M main
git push -u origin main

echo "=== SUCCESS! Pushed to https://github.com/faizafaisal786/faiza-beauty-salon ==="
