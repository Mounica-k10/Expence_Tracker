# 💰 Expense Management System using MERN Stack

A full-stack **Expense Management System** built using the **MERN Stack**. The application helps users track, manage, and analyze their daily expenses through a responsive and user-friendly interface.

## 🚀 Live Demo

🔗 **Live Application:** https://expense-tracker-app-three-beryl.vercel.app/

---

## 📖 Project Description

The **Expense Management System** is a web-based application designed to assist users in tracking and managing their daily expenses.

The application is built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)** to provide a scalable, responsive, and user-friendly expense management experience.

---

## 🎯 Objectives

1. Simplify expense tracking for users.
2. Provide insights into spending patterns for better financial management.
3. Allow users to create, update, and delete expenses and categories.
4. Visualize expense data using charts and reports.
5. Provide a responsive and easy-to-use interface.

---

## ✨ Features

### 🔐 User Authentication and Authorization

- User registration and login.
- Secure authentication using JWT.
- Protected routes for authenticated users.
- User-specific expense data management.

### 💸 Expense and Category Management

- Add new expenses.
- Update existing expenses.
- Delete expenses.
- Manage expense categories.
- Track expenses by date, category, and description.

### 📊 Dashboard and Reporting

- View total expenses.
- Analyze expenses by category.
- View recent transactions.
- Visualize spending patterns using charts and graphs.

### 📱 Responsive User Interface

- Clean and user-friendly interface.
- Responsive design for desktop, tablet, and mobile devices.
- Reusable React components for efficient UI development.

---

## 🏗️ Technical Architecture

### Frontend

- Built using **React.js**.
- State management using **Redux**.
- Responsive UI using **React Bootstrap**.
- Additional libraries include:
  - Material Icons
  - tsparticles
  - React Datepicker
  - Moment.js
  - Unique Names Generator

### Backend

- Built using **Node.js** and **Express.js**.
- RESTful APIs for client-server communication.
- Authentication and authorization using **JSON Web Tokens (JWT)**.
- Middleware used to protect API endpoints.

### Database

- **MongoDB** is used to store application data.
- **Mongoose** is used for schema definition and database operations.

### Deployment

- Frontend deployed on **Vercel**.
- Backend can be deployed on **Render**.
- Database hosted using **MongoDB**.

---

## 🔄 Project Architecture

```text
                    ┌───────────────┐
                    │     User      │
                    └───────┬───────┘
                            │
                            ▼
                 ┌────────────────────┐
                 │  React Frontend    │
                 │      Vercel        │
                 └─────────┬──────────┘
                           │
                        REST API
                           │
                           ▼
                 ┌────────────────────┐
                 │ Node.js + Express  │
                 │      Backend       │
                 └─────────┬──────────┘
                           │
                           ▼
                 ┌────────────────────┐
                 │      MongoDB       │
                 │      Database      │
                 └────────────────────┘

## ⚙️ Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/PullaraoMokkalakathi/Expence_Tracker.git
```

### 2. Go to the Project Directory

```bash
cd Expence_Tracker
```

---

### 3. Install Frontend Dependencies

Go to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend server:

```bash
npm start
```

---

### 4. Install Backend Dependencies

Open another terminal and go to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start the backend server:

```bash
npm run dev
```

---

## 🔑 Environment Variables

Create a configuration file for the backend and add the required environment variables.

```env
MONGO_URL=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_secret_key
```


👨‍💻 Author

Pullarao Mokkalakathi

📧 Email: pullaraosani123@gmail.com

🔗 GitHub: https://github.com/PullaraoMokkalakathi
