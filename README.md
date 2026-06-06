React Product Card
A responsive product card built with React and Tailwind CSS.
Features

Product data stored in a separate product.js file and imported across components
Four isolated components: Name, Price, Description, and Image
Card layout styled with Tailwind CSS
Conditional greeting that displays the user's name or "Hello, there!" if no name is provided
Avatar image displayed only when a name is set

Tech Stack

React
Vite
Tailwind CSS v4

Project Structure
src/
├── App.jsx
├── product.js
└── components/
    ├── Name.jsx
    ├── Price.jsx
    ├── Description.jsx
    └── Image.jsx
    └── Button.jsx

Getting Started
bashnpm install
npm run dev
