# 🎬 Movie Ticket Booking Website

The **Movie Ticket Booking Website** is a sophisticated full-stack web application designed to provide users with a seamless, secure, and efficient platform for discovering movies and booking tickets online.  

This project is divided into two main parts:  
- **Backend (Server)** – built with Node.js and Express, handling authentication, authorization, and ticket management.  
- **Frontend (Client)** – built with React.js, Vite, and Tailwind CSS, delivering a responsive and engaging user interface.  

By combining a robust backend with a dynamic frontend, this application ensures scalability, usability, and performance, transforming the movie ticket booking experience into a hassle-free process accessible across devices.

---

## ✨ Features

- **User Authentication & Authorization**: Secure login, registration, and role-based access using JWT.  
- **Movie Discovery**: Browse movies with details, showtimes, and availability.  
- **Seat Selection & Booking**: Real-time updates on seat availability and booking confirmation.  
- **Ticket Management**: Backend handles ticket creation, validation, and history.  
- **Reusable UI Components**: Forms, navigation, and modals for a smooth user experience.  
- **Protected Routes**: Context-based authentication ensures secure access to dashboards and user-specific pages.  
- **Responsive Design**: Tailwind CSS ensures a modern, mobile-friendly interface.  

---

## 🛠️ Tech Stack

| Category   | Technology          | Purpose                                                                 |
|------------|---------------------|-------------------------------------------------------------------------|
| **Frontend** | React.js (with Vite) | High-performance, component-based user interface                       |
| **Frontend** | Tailwind CSS        | Utility-first CSS framework for rapid UI development                   |
| **Frontend** | React Router        | Client-side routing and protected routes                               |
| **Frontend** | React Context API   | Global state management for authentication                             |
| **Backend**  | Node.js             | Event-driven runtime for building the server                           |
| **Backend**  | Express.js          | RESTful API framework for routing and middleware                       |
| **Backend**  | JWT (JSON Web Tokens) | Secure authentication and API protection                              |
| **Backend**  | MongoDB / MySQL     | Database for storing users, movies, bookings                           |
| **Backend**  | Mongoose / Sequelize | ODM/ORM for structured data modeling                                   |

---

## 🔑 Architecture

- **Controllers**: Manage core business logic.  
- **Middleware**: Handle authentication, error processing, and data validation.  
- **Models**: Define database schema for users, movies, and bookings.  
- **RESTful APIs**: Connect backend to frontend for smooth data exchange and secure transactions.  
- **Separation of Concerns**: Clear distinction between backend and frontend for scalability and maintainability.  

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16.x or later)  
- npm / yarn  
- Database instance (MongoDB Atlas or local MySQL)  

---

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/movie-ticket-booking.git
cd movie-ticket-booking
```

---

### 2. Backend (Server) Setup
```bash
cd backend
npm install
```

Create a `.env` file in `/backend`:
```env
PORT=5001
DATABASE_URL=your_database_connection_string
JWT_SECRET=your_strong_secret_key
JWT_EXPIRES_IN=1d
```

---

### 3. Frontend (Client) Setup
```bash
cd frontend
npm install
```

Create a `.env` file in `/frontend`:
```env
VITE_API_BASE_URL=http://localhost:5000
```

---

## 🏃 Running the Application

Start **Backend (Server)**:
```bash
npm run dev
```
Backend runs at: `http://localhost:5001`

Start **Frontend (Client)**:
```bash
npm run dev
```
Frontend runs at: `http://localhost:5173` (or similar port)

---

## 🤝 Contributing

1. Fork the Project  
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)  
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)  
4. Push to the Branch (`git push origin feature/AmazingFeature`)  
5. Open a Pull Request  

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.
