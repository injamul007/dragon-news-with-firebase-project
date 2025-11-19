# 📰 Dragon News — Modern News Portal with Firebase Authentication

## 📘 Project Name

**Dragon News — Real-Time News & Authentication-Based Portal**

---

## 🎯 Project Purpose

**Dragon News** is a dynamic and responsive news platform focused on delivering all types of **national and international news** in a clean and organized interface.

The project highlights a professional **frontend-only workflow**, using:

- **Firebase Authentication**
- **React Router** for routing
- **JSON-based local data** (stored inside `/public` folder)
- **Private routes** to secure detailed news pages

This project is perfect for practicing **React fundamentals**, **private routing**, **authentication**, and **UI layout structuring** without a backend.

---

## 🌐 Live URL

🔗 **Live Website:**  https://dragon-news-project-25503.web.app/category/0

---

## 🚀 Key Features

### 🏠 Home Page

- Displays latest news dynamically from local JSON dataset
- Categories for filtering different types of news (Sports, Politics, Entertainment, International, etc.)
- Clean layout with responsive cards
- Automatic routing to detailed news pages
- Modern UI with Tailwind CSS

### 🔐 Authentication (Firebase)

- Email/Password login
- Google Sign-In authentication
- Registration page with essential fields
- Auth state managed via React Context API
- Private routes implemented using React Router
- Redirect user back to intended page after login

### 📄 News Details Page

- Contains full news description
- Access restricted by **Private Route**
- Shows category, author info, publish date, and full content

### 📂 Data Handling

- No backend — news stored in `/public/news.json`
- Fetch news data using `fetch()` API from local JSON file
- Fast loading & beginner-friendly structure

### 🎨 UI & Design

- Fully responsive layout
- Tailwind CSS + basic animation utilities
- **Breaking news ticker using React Fast Marquee**
- Toast messages for user feedback
- Clean navigation bar & footer
- Well-structured category sidebar

---

## 🧩 Tech Stack Used

| Category           | Technologies                               |
| ------------------ | ------------------------------------------ |
| **Frontend**       | React.js, React Router, Tailwind CSS       |
| **Authentication** | Firebase (Email/Password + Google Sign-In) |
| **Data**           | Local JSON (no backend)                    |
| **Hosting**        | Netlify / Firebase Hosting                 |
| **UI Utilities**   | React Icons, Tailwind Components           |

---

## 📦 NPM Packages Used

| Package Name                     | Purpose                               |
| -------------------------------- | ------------------------------------- |
| **react**                        | Core UI library                       |
| **react-router-dom**             | Routing + private routes              |
| **firebase**                     | User authentication                   |
| **react-icons**                  | Icons for UI enhancement              |
| **tailwindcss**                  | Styling framework                     |
| **react-fast-marquee**           | Smooth scrolling breaking news ticker |
| **react-toastify / sweetalert2** | Toast & alert notifications           |

--------------|---------|
| **react** | Core UI library |
| **react-router-dom** | Routing + private routes |
| **firebase** | User authentication |
| **react-icons** | Icons for UI enhancement |
| **tailwindcss** | Styling framework |
| **react-toastify / sweetalert2** | Toast & alert notifications |

---

## 📦 Dependencies

```json
{
  "@tailwindcss/vite": "^4.1.14",
  "date-fns": "^4.1.0",
  "firebase": "^12.4.0",
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-fast-marquee": "^1.6.5",
  "react-icons": "^5.5.0",
  "react-router": "^7.9.4",
  "react-toastify": "^11.0.5",
  "tailwindcss": "^4.1.14"
}
```

---

## 📥 Installation & Setup

To run this project on your local machine:

```bash
# Clone the repository
git clone https://github.com/injamul007/dragon-news-with-firebase-project.git

# Navigate into the project directory
cd dragon-news-with-firebase-project

# Install dependencies
npm install

# Start the development server
npm run dev
```

---
