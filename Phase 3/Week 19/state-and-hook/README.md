# 📘 React Context API: Providing Context

## 📌 What is React Context?

React Context is a powerful feature that allows you to **share values across the component tree** without manually passing props at every level. It's perfect for global data like themes, user authentication, language settings, etc.


## 🏗️ How to Provide Context

To use context in your application, follow these steps:

1. **Create the context** using `React.createContext()`.
2. **Wrap your components** with the `Context.Provider`.
3. **Pass a value** to the `Provider` which can be consumed by any child component.


## 🧾 Example: Theme Context Provider

### 1️⃣ Create the Context

```jsx
// ThemeContext.js
import { createContext } from 'react';

const ThemeContext = createContext(); // Default value can be passed here if needed
export default ThemeContext;


# 🌐 Understanding `useContext` Hook in React

## 📌 What is `useContext`?

The `useContext` hook is a built-in React hook that allows you to consume values from a **Context** without the need to manually use the `<Context.Consumer>` component. It simplifies **state management** and **data sharing** between deeply nested components without prop drilling.

---

## 🧠 Why Use `useContext`?

Imagine you want to share a piece of data (like a user's theme or language) across many components in your app. Without context, you'd have to pass that data through every level of your component tree using props — which is messy and inefficient.

With `useContext`, you can:
- Avoid prop drilling.
- Easily access shared state/data across multiple components.
- Write cleaner, more maintainable code.

---

## 🛠️ How Does It Work?

To use `useContext`, you first need a context object created with `React.createContext()`. Then you wrap your components with a `Context.Provider` and finally consume the data using `useContext`.

---

## 📦 Example: Theme Context

```jsx
// ThemeContext.js
import React, { createContext } from 'react';

export const ThemeContext = createContext();
