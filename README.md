# 🏨 Booking & Listing Backend API

A complete backend API built with **Node.js, Express, MongoDB** that allows users to register, create profiles, list properties, and manage bookings — similar to platforms like Airbnb.

---

## 🚀 Features

### 🔐 Authentication

* User Registration & Login
* JWT-based Authentication (stored in cookies)
* Secure password hashing using bcrypt

### 👤 Profile Management

* Create Profile
* Get Logged-in User Profile
* Update Profile
* Delete Profile

### 🏡 Listing System

* Create Listing (Only Hosts)
* Get All Listings (with search)
* Get Single Listing
* Update Listing (Only Owner)
* Delete Listing (Only Owner)

### 📅 Booking System

* Create Booking
* Get My Bookings
* Get Single Booking
* Update Booking
* Delete Booking

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* Cookie Parser
* Bcrypt

---

## 📁 Project Structure

```
project/
│── config/
│   └── db.js
│
│── models/
│   ├── user.js
│   ├── profile.js
│   ├── Listing.js
│   ├── Booking.js
│
│── controllers/
│   ├── authController.js
│   ├── profileController.js
│   ├── listingController.js
│   ├── bookingController.js
│
│── routes/
│   ├── authRoute.js
│   ├── profileRoute.js
│   ├── listingRoutes.js
│   ├── BookingRoutes.js
│
│── middlewares/
│   ├── authmiddleware.js
│   ├── isHostMiddleware.js
│
│── app.js
│── .env
```

---

## 🔐 Authentication Flow

1. User logs in
2. JWT token is generated
3. Token is stored in **HTTP-only cookies**
4. Middleware verifies token
5. `req.userId` is used for protected routes

---

## 🧠 Role-Based Access

* `isHost = false` → Cannot create listings ❌
* `isHost = true` → Can create/update/delete listings ✅

---

## 📡 API Endpoints

### 🔐 Auth Routes

| Method | Endpoint             | Description   |
| ------ | -------------------- | ------------- |
| POST   | `/api/auth/register` | Register user |
| POST   | `/api/auth/login`    | Login user    |

---

### 👤 Profile Routes

| Method | Endpoint              | Description    |
| ------ | --------------------- | -------------- |
| POST   | `/api/profile/create` | Create profile |
| GET    | `/api/profile/get`    | Get profile    |
| PUT    | `/api/profile/update` | Update profile |
| DELETE | `/api/profile/delete` | Delete profile |

---

### 🏡 Listing Routes

| Method | Endpoint                  | Description                |
| ------ | ------------------------- | -------------------------- |
| POST   | `/api/listing/create`     | Create listing (Host only) |
| GET    | `/api/listing/read`       | Get all listings           |
| GET    | `/api/listing/read/:id`   | Get single listing         |
| PUT    | `/api/listing/update/:id` | Update listing             |
| DELETE | `/api/listing/delete/:id` | Delete listing             |

---

### 📅 Booking Routes

| Method | Endpoint                  | Description        |
| ------ | ------------------------- | ------------------ |
| POST   | `/api/booking/create`     | Create booking     |
| GET    | `/api/booking/read`       | Get my bookings    |
| GET    | `/api/booking/get/:id`    | Get single booking |
| PUT    | `/api/booking/update/:id` | Update booking     |
| DELETE | `/api/booking/delete/:id` | Delete booking     |





## ▶️ Installation & Setup

```bash
# Clone repo
git clone <your-repo-url>

# Install dependencies
npm install

# Run server
npm start
```

---

## 🔥 Important Concepts Implemented

* JWT Authentication with Cookies
* Role-Based Authorization (Host system)
* Ownership Validation (User can modify only their data)
* MongoDB Relationships using `populate()`
* MVC Architecture

---

## 🚀 Future Improvements

* Booking date conflict validation
* Payment integration (Stripe)
* Image upload (Cloudinary)
* Admin dashboard
* Reviews & Ratings system

---

## 👨‍💻 Author

Developed by **Web Developers**

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
