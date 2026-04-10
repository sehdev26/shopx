# 🛍️ ShopX – Mini E-Commerce Application

---

## 🎯 Objective

To build a mini e-commerce clothing application using ReactJS that demonstrates:

* Modern React development practices
* State management using Redux Toolkit
* Client-side routing using React Router
* Performance optimization techniques
* Clean and scalable frontend architecture

---

## 📌 Project Overview

ShopX is a modern and responsive mini e-commerce application that allows users to browse products, search, filter, and view detailed product information.

The application is built with a focus on performance, clean code structure, and user experience.

---

## 🚀 Features

* 🏠 Product Listing Page (Home)
* 🔍 Search products by title
* 🧩 Filter by category
* 📦 Product Details page
* ⚡ Optimized rendering performance
* 🎨 Modern UI with animations and responsive design
* 💾 Persistent filters using localStorage
* 🧠 Reusable component-based architecture

---

## 🛠️ Tech Stack

### Frontend

* ReactJS (Functional Components + Hooks)
* React Router DOM (Routing)
* Redux Toolkit (State Management)

### Styling

* Styled Components
* Custom CSS (Responsive Grid + Animations)

### API

* DummyJSON API
  https://dummyjson.com/products

---

## 📌 State Management Approach

* Redux Toolkit is used for global state management (required)
* It helps maintain predictable and scalable state
* React Context was considered, but Redux was preferred for better scalability and structure

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash id="clonecmd"
git clone https://github.com/your-username/shopx.git
cd shopx
```

### 2️⃣ Install dependencies

```bash id="installcmd"
npm install
```

### 3️⃣ Run the application

```bash id="runcmd"
npm run dev
```

### 4️⃣ Open in browser

```bash id="browsercmd"
http://localhost:5173
```

---

## 📁 Project Structure

```id="structure"
src/
│── api/               # API handling
│── components/        # Reusable UI components
│── pages/             # Home & Product Details pages
│── redux/             # Redux slice & store
│── utils/             # Helper functions
│── constants/         # Static constants
│── context/           # Context API (optional)
│── App.jsx
│── main.jsx
```

---

## ✅ Assignment Requirements Coverage

### 1. Product Listing Page (/)

* Fetches 100+ products from public API

* Displays:

  * Product Image
  * Title
  * Price
  * Short Description (truncated)

* Features:

  * Search by title
  * Category filter
  * Size filter (UI-based due to API limitation)
  * Loading state handling
  * Error handling

* Optimization:

  * Fast rendering using memoization
  * No pagination used (as required)

---

### 2. Product Details Page (/product/:id)

* Fetch product data by ID
* Displays:

  * Large product image
  * Category
  * Title
  * Full description
  * Price

---

### 🎁 Bonus Features

* Persist filters using localStorage
* Smooth animations and UI improvements
* Performance optimizations using React.memo & useMemo

---

## ⚡ Performance Optimizations

* Used **React.memo** to prevent unnecessary re-renders
* Used **useMemo** for optimized filtering logic
* Centralized API calls for better maintainability
* Avoided unnecessary state updates

---

## 🎨 UI/UX Highlights

* Clean and modern card-based layout
* Smooth hover animations
* Gradient styling for pricing
* Responsive design for all screen sizes
* Improved spacing and visual hierarchy

---

## ❗ Error Handling

* API errors handled gracefully
* User-friendly error messages displayed
* Loading state shown during API calls

---

## ⚠️ Assumptions Made

* Size filter is implemented as UI-only since API does not provide size data
* Data structure is dependent on DummyJSON API
* No pagination used as per assignment instructions
* Minimum 100 products fetched using API query parameter

---

## 🎯 Evaluation Considerations

This project was built keeping in mind:

* Clean and scalable code structure
* Reusable components
* Proper use of React Hooks
* Efficient state management using Redux
* Optimized rendering performance
* Responsive and modern UI/UX
* Robust error handling

---

## 🌐 Live Demo

Not deployed yet / Can be deployed if required

---

## 🔮 Future Improvements

* Add Cart functionality
* Wishlist feature
* User authentication
* Infinite scrolling or lazy loading
* Advanced filtering (price, rating)

---

## 👨‍💻 Author

**Sehdev Thapar**
Senior Backend Developer (Laravel / PHP)
Exploring Modern Frontend Development 🚀

---

## 📌 Submission Notes

This project was built as part of a ReactJS technical assessment.
All required features have been implemented along with additional UI and performance enhancements.

---
