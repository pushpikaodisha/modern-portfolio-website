# Modern Portfolio Website

A multi-page developer portfolio website built with semantic **HTML5**, modern **CSS3**, and **Vanilla JavaScript**, featuring dark/light theme persistence, filterable projects, testimonial carousel, and print-ready resume styles.

![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Custom_Properties-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## Preview

![Modern Portfolio Website Preview](docs/preview.png)

## Key Features

- **Dark / Light Theme Toggle**: Persistent theme switcher using `localStorage` and CSS custom properties.
- **Interactive Portfolio**: Category filtering (`[data-filter]`) and accessible project preview modal (`Escape` key close).
- **Skills & Testimonials**: Animated skill bars, CSS `conic-gradient` circular progress indicators, animated counters, and testimonial carousel.
- **UX Enhancements**: Click-to-copy email toast notifications, automatic blog reading-time badges, sticky navbar with mobile drawer, back-to-top button, and `@media print` resume styling.
- **Zero External Image Dependencies**: Self-contained inline SVG placeholder cards load reliably offline and online.

## Tech Stack

- **Markup & Styles**: HTML5, CSS3 (Grid, Flexbox, Custom Properties)
- **Scripting**: Vanilla JavaScript (ES6+, IntersectionObserver)
- **Icons & Typography**: Font Awesome 6, Google Fonts (`Inter`)

## Quick Start

```bash
git clone https://github.com/pushpikaodisha/modern-portfolio-website.git
cd modern-portfolio-website
python -m http.server 8080
```

## Project Structure

```text
modern-portfolio-website/
├── css/
│   └── style.css
├── docs/
│   └── preview.png
├── js/
│   ├── animations.js
│   ├── contact.js
│   ├── main.js
│   └── portfolio.js
├── about.html
├── blog.html
├── contact.html
├── index.html
├── portfolio.html
├── README.md
├── skills.html
└── testimonials.html
```

## License

This project is licensed under the [MIT License](LICENSE).
