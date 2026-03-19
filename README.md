# 👗 Dress Collection — React Shopping App

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Animations-1572B6?logo=css3&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

A modern, responsive dress shopping website built with **React 18** and vanilla **JavaScript**. Browse curated dress collections, filter by category, and manage your cart — all in a smooth, animated UI.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎨 Modern UI/UX | Gradient designs with smooth animations and transitions |
| 📱 Responsive | Fully adaptive layout for desktop, tablet, and mobile |
| 🛒 Shopping Cart | Add items, adjust quantities, and remove products |
| 🔍 Search | Instant keyword search across all products |
| 🏷️ Category Filters | Browse by Casual, Formal, Party, and Summer collections |
| ⚡ Real-time Updates | Cart totals and item counts update instantly |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher
- npm v8 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Sudeep5363/demo.git
cd demo

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the app.

### Build for Production

```bash
npm run build
```

The optimised build will be output to the `build/` directory.

---

## 🗂️ Project Structure

```
demo/
├── public/
│   └── index.html          # HTML entry point
├── src/
│   ├── components/
│   │   ├── Header.js       # Top navigation bar with cart icon and search
│   │   ├── Filters.js      # Category filter button group
│   │   ├── ProductCard.js  # Individual product display card
│   │   ├── Cart.js         # Sliding cart sidebar
│   │   └── Footer.js       # Page footer
│   ├── data/
│   │   └── products.js     # Static product catalogue data
│   ├── App.js              # Root application component & state
│   ├── App.css             # Component-level styles
│   ├── index.js            # React DOM render entry point
│   └── index.css           # Global / reset styles
├── .gitignore
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
└── README.md               # ← You are here
```

---

## 🛠️ Technologies

- **React 18** — Component-based UI library
- **JavaScript ES6+** — Modern JS features (arrow functions, destructuring, modules)
- **CSS3** — Keyframe animations, Flexbox, Grid, and CSS variables
- **React Hooks** — `useState` for local state management

---

## 📖 How It Works

1. **Browsing** — Products are rendered from `src/data/products.js` as `ProductCard` components.
2. **Filtering** — Clicking a category button in `Filters.js` updates a filter string in `App.js` state, re-rendering only matching products.
3. **Searching** — The search bar in `Header.js` lifts its value to `App.js`, which filters products by name and description.
4. **Cart** — `Cart.js` reads from and writes to cart state managed in `App.js`; quantities and totals update in real time.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a pull request.

---

## 📝 Changelog

See [CHANGELOG.md](CHANGELOG.md) for a full history of changes.

---

## 📄 License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE) for details.

---

<div align="center">Made with ❤️ using React</div>
