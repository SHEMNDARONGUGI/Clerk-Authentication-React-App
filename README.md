# Clerk Authentication React App

A simple authentication system built with **React**, **Vite**, and **Clerk**.  
This project demonstrates how to implement authentication, protected routes, and user management in a React application.

---

## 🚀 Features

- User authentication with Clerk
- Sign Up and Sign In pages
- Protected dashboard route
- User session management
- Sign out functionality
- Responsive UI using TailwindCSS
- Client-side routing with React Router

---

## 🛠️ Tech Stack

- React
- Vite
- Clerk Authentication
- React Router
- TailwindCSS

---

## 📂 Project Structure

src<br>
├── App.jsx<br>
├── main.jsx<br>
├── index.css<br>
└── components

### Key Files

- **main.jsx** – Application entry point with ClerkProvider and Router
- **App.jsx** – Handles routes and authentication logic

---

## ⚙️ Installation

Clone the repository

```bash
https://github.com/SHEMNDARONGUGI/Clerk-Authentication-React-App.git

```

---

## In .env file

VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

---

## 🔐 Authentication Flow

1. User visits the homepage

2. User signs in or signs up using Clerk

3. After authentication, the user is redirected to the dashboard

4. The dashboard route is protected using a custom ProtectedRoute

5. Signed-in users can log out using the Clerk UserButton

---

## Screenshots

![alt text](image.png)<br>

#### Sign-up Page

![alt text](image-1.png)

#### Sign-in Page

![alt text](image-3.png)

#### Dashboard

![alt text](image-2.png)
