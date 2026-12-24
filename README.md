<div align="center">

# 🧱 Dev Stack

**Pick your tools and put together your own dev stack.**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[🔗 Live Site]- 

</div>

---

## 📖 About

Starting a project and not sure what to use? Dev Stack shows popular frontend, backend, database and DevOps tools in one place. Add the ones you like and see your stack take shape.

## ✨ Features

- **Browse 12 technologies** with their category, difficulty and rating.
- **Build your stack** by adding tools, removing one, or clearing everything. You can't add the same one twice.
- **Use it on any screen**, from phone to desktop.

## 🛠️ Built With

React, Vite, Tailwind CSS and React-Toastify. The technology data lives in a JSON file.

## 🚀 Run Locally

```bash
npm install
npm run dev
```

---

## ❓ React Questions

### 1. What is JSX, and why is it used in React?

It's basically HTML written inside JavaScript. You can see what the screen will look like right in the code, and drop in values with `{}`.

### 2. What is the difference between props and state?

Props come from the parent, and a component only reads them. State belongs to the component and can change. When it does, React updates the screen.

### 3. What does the `useState` hook do, and where is it used here?

It gives a component a memory. `App.jsx` uses it for the technology list, your stack, loading and errors. `Navbar.jsx` uses it to open the mobile menu and highlight the active link.

### 4. What does the `useEffect` hook do, and why is it needed?

It runs code after the component shows up on screen. Here it fetches the JSON file. The empty `[]` stops it from fetching again every time something changes.

### 5. Why does every item in a `.map()` list need a unique `key`?

It's like a name tag. React uses it to tell which item was added, removed or changed. Here the key is `technology.id`.

### 6. What is conditional rendering?

Showing one thing or another depending on what's true. If your stack is empty you see a message, otherwise you see the list:

```jsx
{isEmpty ? <p>Your stack is empty.</p> : <ul>...</ul>}
```

### 7. How do you pass data between parent and child?

The parent sends data down as props. It can also send a function, which the child calls to report back. For example, a card calls `onAdd(technology)` and `App` updates the stack.