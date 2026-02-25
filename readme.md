# Scroll-Driven Hero Animation

A high-performance, scroll-driven hero section built as an assignment for the Itzfizz Digital.

**[🚀 View Live Demo](https://rishi13mm.github.io/itzfizz-scroll-driven-hero-animation/)**

<br>

## 📖 About The Project

This project features a dynamic, synchronized scroll animation where a progress bar tracks the user's scroll position, triggering a staggered neon-glow effect on the headline letters. As the scroll reaches specific milestones, statistical data cards seamlessly reveal themselves. 

Originally prototyped in vanilla HTML/JS, the project was migrated to a modern **React + Vite** build pipeline to ensure optimized production assets, modular component structure, and memory-safe animation lifecycles.

<br>

## 🛠 Tech Stack

* **Core:** HTML, CSS, Javascript
* **Framework:** React
* **Styling:** Tailwind CSS
* **Animation:** GSAP 
* **Deployment:** GitHub Pages

<br>

## 💡 Technical Highlights & Problem Solving

During development, several technical challenges were addressed to ensure a flawless user experience:

1.  **Animation Synchronization (The Math):** To ensure the progress thumb reaches the end of the bar at the exact millisecond the final letter glows, the GSAP `stagger` amount and individual tween `duration` were mathematically balanced to perfectly equal the progress bar's total timeline duration (1.0).
2.  **React Lifecycle Management:** Implemented `gsap.context()` within a `useEffect` hook to strictly scope animations to the component. This ensures the `ScrollTrigger` instances are properly reverted and cleaned up when the component unmounts, preventing memory leaks.

<br>

## 🚀 Getting Started (Local Setup)

To view the source code and run the project locally:

**1. Clone the repository**
```bash
git clone https://github.com/Rishi13MM/itzfizz-scroll-driven-hero-animation.git
```

**2. Navigate to the directory**
```bash
cd itzfizz-scroll-driven-hero-animation
```

**3. Install dependencies**
```bash
npm install
```

**4. Start the Vite development server**
```bash
Bash npm run dev
```

Open http://localhost:5173 in your browser to view the project

<br>

Designed and coded by Rishi (MCA Student)