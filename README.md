# WildNav Orienteering & Navigation Course Company - Web Template

An exceptionally premium, responsive, and interactive multi-page template crafted specifically for outdoor adventure academies, orienteering competitions, map & compass schools, and wilderness survival training outfits. 

Built with rich visual design patterns (e.g. organic forest color schemes, compass card centering, custom micro-animations, and full RTL/dark mode support), this template is designed to captivate visitors immediately.

---

## 🧭 File Structure

```text
Orienteering & Navigation Course Company/
├── assets/
│   ├── css/
│   │   ├── style.css         # Main styles (Layout, Variables, Animations)
│   │   ├── dark-mode.css     # Redefined variables & selectors for Dark Theme
│   │   └── rtl.css           # Direction alignments for Right-to-Left layouts
│   ├── js/
│   │   └── main.js           # Core interaction logic (Toggles, Quiz, Slider)
│   └── images/               # Image resources
├── pages/
│   ├── home2.html            # Alternate Home Page (6 Sections + Quiz & Pricing Calculator)
│   ├── about.html            # Story & Ethics Page (3 Sections)
│   ├── services.html         # Curriculums & Gear Rentals Page (3 Sections)
│   ├── blog.html             # Celestial & Map Guides Page (3 Sections)
│   ├── contact.html          # Contact Forms & FAQ Accordions Page (3 Sections)
│   ├── login.html            # Forest dark theme Login Card Page (Matches Screenshots)
│   ├── register.html         # Forest dark theme Register Card Page (Matches Screenshots)
│   ├── 404.html              # Custom wilderness 404 error guide (3 Sections)
│   └── coming-soon.html      # Launch countdown timer page (3 Sections)
├── index.html                # Main Landing Page (6 Sections)
└── README.md                 # Project Documentation
```

---

## 🎨 Premium Visual Design System

### 1. Organic Landscape Color Palette
- **Primary Green (`#1b4332`)**: Deep evergreen tone representing mature spruce and fir tree canopies.
- **Primary Medium Green (`#2d6a4f`)**: Represents trail moss and vegetation.
- **Accent Orange (`#d94e1f`)**: Matches the international bright orange diagonal color split of competitive orienteering checkpoint control flags and magnetic compass needles.
- **Off-White Sand (`#faf9f6`)**: Natural tone for crisp, readable backgrounds in light mode.
- **Deep Charcoal Spruce (`#0f1e15`)**: Luxurious deep, dark canvas background for dark mode, matching the screenshots.

### 2. High-Grade Typography
- **Outfit**: Modern, geometric sans-serif from Google Fonts with high letter-spacing and strong character for titles and headings.
- **Inter**: Neutral, hyper-legible body typography providing seamless readability across low-resolution mobile devices.

### 3. Navigation Centering Rules
- As strictly instructed by the client: **all section headings and card internal content are perfectly centered** to establish an elegant, uniform layout rhythm.
- Beautiful, high-resolution, thematic graphics of mountains, forests, maps, sighting devices, and climbers sourced from Unsplash are integrated across pages with no duplicates.

---

## ⚙️ Interactive Core Features

### 🌗 Light / Dark Mode Toggle
- Features a stateful toggle in the header that switches between light sand themes and rich, deep evergreen dark themes.
- Leverages local storage (`wildnav-theme`) to preserve user settings and automatically respects system color-scheme preferences (`prefers-color-scheme`) on initial visits.

### 🗺️ RTL Layout Integration
- Built-in `dir="rtl"` toggler in both the desktop header and mobile nav menu to immediately support right-to-left scripts like Arabic and Hebrew. 
- Aligns lists, headings, and input toggles accordingly while maintaining structured card center alignment.

### 🛡️ Client-Side Validation Engine
- Forms on the registration page, contact page, blog giveaway, and login include real-time client-side checks with elegant custom warning boxes.
- Password fields include responsive eye icons for quick inline character visualization.

### 🏆 Interactive Pathfinder IQ Quiz
- Featured on `pages/home2.html`: A custom Javascript mini-app that tests the user's wilderness navigation knowledge (contours, magnetic declination, moss growth patterns).
- Updates progress bars dynamically and yields customized rankings (e.g. Master Navigator) upon completion.

### 🎚️ Dynamic Group Discount Price Slider
- Featured on `pages/home2.html`: An interactive sliding calculator enabling corporate teams or scout leaders to adjust participant numbers (1 to 50) and watch rates reduce automatically based on volume discount tiers (10%, 20%, 30%).

### ⏱️ Live Event Timers
- Integrated on `index.html` and `pages/coming-soon.html`: Robust Javascript timers counting down exact days, hours, minutes, and seconds to upcoming orienteering cups and grand academy launches.

---

## 📱 Header Navigation Rules

- **Mobile Viewports (360px & 768px)**:
  - Header displays **only** the WildNav Brand Logo and Brand Name on the left, with an elegant hamburger menu on the right.
  - When clicked, a full-height navigation drawer slides in smoothly, appending the RTL toggle, Theme switch, and Login button at the bottom for flawless mobile ergonomics.
- **Desktop Viewports (1024px & 1440px)**:
  - Header expands to show Logo and Name on the left, primary navigation links (Home, Home 2, About, etc.) centered, and utility actions (RTL, Theme, and primary Login button) on the right.

---

## 🚀 Speed, Accessibility, & SEO Standards
- **WCAG 2.1 AA Compliant**: All interactive icons have dedicated `aria-label` tags, and input elements include correctly mapped semantic headings and labeled fields.
- **Optimized Performance**: Styled with lightning-fast pure CSS animations, avoiding heavy framework downloads.
- **SEO Ready**: Compelling, unique meta descriptions, clean responsive headers, semantic HTML5 section elements, and distinct IDs are declared across all templates.
