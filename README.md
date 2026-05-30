# Personal Website

A dark, sleek, and highly responsive single-page personal website for showcasing a portfolio, resume, and blog.

🔗 **Live Site:** [https://dvorth.github.io/personal-website/](https://dvorth.github.io/personal-website/)

## Tech Stack
This project was built without any build tools for maximum simplicity and zero-configuration hosting.
- **HTML5** & **Vanilla CSS**
- **Vanilla JavaScript**
- **GSAP & ScrollTrigger** — For staggered reveals, line drawing, and complex scroll animations.
- **Lenis** — For buttery smooth momentum scrolling.

## Project Structure
```text
personal-website/
├── index.html                 # Single-page entry point with all 6 sections
├── src/
│   ├── styles/
│   │   ├── base.css           # CSS variables, typography, and utility classes
│   │   ├── nav.css            # Floating pill taskbar styles
│   │   ├── hero.css           # Landing section styles
│   │   ├── portfolio.css      # Bento-grid project cards
│   │   ├── about.css          # Split layout bio and bento stats
│   │   ├── resume.css         # Vertical timeline styles
│   │   ├── blog.css           # Featured post and card grid
│   │   ├── contact.css        # Form and contact information
│   │   └── animations.css     # CSS keyframes and GSAP reveal classes
│   └── js/
│       ├── main.js            # Entry point: Lenis setup, GSAP ticking, filters
│       ├── navigation.js      # ScrollSpy active state logic
│       └── animations.js      # GSAP ScrollTrigger timeline configuration
```

## How to Update the Live Website

This website is automatically hosted and deployed using **GitHub Pages**. Whenever you make a change to the code on your computer, you just need to save the files and run three simple commands in your terminal to push the updates to the live site.

Open your terminal in the project folder and run:

```powershell
git add .
git commit -m "update website"
git push
```

Within 1–2 minutes, your live website link will automatically reflect the new changes!
