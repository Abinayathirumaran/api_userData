# Employee Data Fetcher (JavaScript Task)

## 📌 Project Overview
This project is a simple **JavaScript web application** that fetches user data from the **Fake Store API** and displays it in a responsive card layout using **Bootstrap**.

The application demonstrates how to use **JavaScript Fetch API, Async/Await, DOM manipulation, and Bootstrap components** to build a dynamic UI.

---

## 🚀 Features
- Fetches user data from an external API
- Uses **Async / Await** for asynchronous operations
- Displays users in **responsive Bootstrap cards**
- Shows a **loading spinner** while fetching data
- Handles API errors using **try...catch**
- Responsive layout for **mobile, tablet, and desktop**

---

## 🛠️ Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript (ES6)**
- **Bootstrap 5**
- **Bootstrap Icons**
- **Fake Store API**

---

## 📂 Project Structure
project-folder
│
├── index.html
├── style.css
├── script.js
└── README.md


## Screenshots

![Profile Page](assets/preview.png)
---

## 📄 How It Works
1. The application sends a request to the API:
https://fakestoreapi.com/users


2. JavaScript fetches the user data.
3. The response is converted into JSON format.
4. Each user is displayed dynamically as a **Bootstrap card**.
5. The loader disappears once data is loaded.

---

## 💻 Key JavaScript Concepts Used

### Fetch API
Used to retrieve user data from the external API.

```javascript
const response = await fetch("https://fakestoreapi.com/users");