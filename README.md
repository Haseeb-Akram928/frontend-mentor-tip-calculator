# 💸 Frontend Mentor - Tip Calculator App

This is a solution to the [Frontend Mentor Tip Calculator challenge](https://www.frontendmentor.io/challenges/tip-calculator-app-ugJNGbJUX).  
Frontend Mentor challenges help you improve your coding skills by building realistic projects.

**[Open the live app](https://haseeb-akram928.github.io/frontend-mentor-tip-calculator/)**

---

## 🚀 Overview

The Tip Calculator App lets users quickly calculate how much tip to leave based on the bill amount, tip percentage, and number of people. It also splits the total per person and displays it clearly.

---

## ✨ Features

- Enter **bill amount** and **number of people**
- Select a predefined **tip percentage** or enter a **custom tip**
- Calculates:
  - 💵 Tip per person
  - 🧾 Total per person
- Explains invalid input (negative values, zero people or a fraction of a person)
- Reset button to start over
- Fully responsive layout
- Interactive styling (hover/focus states)
- Built with **React**

---

## 📸 Screenshots

### Desktop View

![Desktop Screenshot](./src/images/desktop-view.png)

### Mobile View

![Mobile Screenshot](./src/images/mobile-view.png)

---

## 🛠️ Built With

- **React** (useState, components, props)
- **CSS** (custom properties, grid, flexbox)
- **Vite**
- **Vitest** and **React Testing Library**
- **Frontend Mentor design files**

---

## 📂 Project Structure

```text
frontend-mentor-tip-calculator/
├── public/                     # Favicon
├── src/
│   ├── components/
│   │   ├── Input.jsx           # Bill, tip and number of people
│   │   └── Display.jsx         # Amounts per person and reset button
│   ├── images/                 # Icons and screenshots
│   ├── App.jsx                 # State shared by both components
│   ├── App.css
│   ├── calculateTip.js         # Calculation and validation
│   ├── *.test.js, *.test.jsx   # Tests
│   └── main.jsx
├── index.html
└── package.json
```

---

## 📚 What I Learned

- Handling form state in React with `useState`
- Managing **conditional rendering** (custom tip input vs. preset buttons)
- Keeping UI consistent with **focus states** and **selected styles**
- Breaking project into reusable components (`Input`, `Display`)

---

## 🚀 Getting Started

You need [Node.js](https://nodejs.org/) 24 (24.15 or newer).

1. Clone this repo

   ```bash
   git clone https://github.com/Haseeb-Akram928/frontend-mentor-tip-calculator.git
   cd frontend-mentor-tip-calculator
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Start the development server

   ```bash
   npm run dev
   ```

   Then open the URL shown in the terminal (by default <http://localhost:5173>).

### Scripts

| Command           | What it does                            |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Starts the development server           |
| `npm run build`   | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally     |
| `npm run lint`    | Checks the code with ESLint             |
| `npm test`        | Runs the tests with Vitest              |

Every push to `main` is checked, built and published to GitHub Pages.

---

## 🙌 Acknowledgments

- Frontend Mentor for providing the challenge
- Inspiration from the frontend developer community 💙
