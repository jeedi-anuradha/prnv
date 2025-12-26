Backend

Tech: Node.js, Express, MongoDB, JWT, bcrypt, cors, dotenv

Features:

1.User & Technician auth

2.Role-based access

3.Technician management by category

4.Slot booking with conflict check & automatic expiry

5.Booking cancellation & notifications

API Endpoints:

GET / – Get users

POST /users – Register

POST /users/login – Login

GET /get/technician?category= – List technicians

POST /post/technician – Add technician

POST /booking – Create booking

GET /booking?technicianId= – Get bookings

DELETE /cancel/:id – Cancel booking

GET /notifications – Get notifications

Rules: No overlapping bookings, only BOOKED slots can be cancelled, expired automatically, notifications on new booking.

Frontend

Tech: React, React Router, Tailwind CSS, Fetch API, localStorage (JWT)

Features:

1.Login/Register with roles

2.Category-based technician filtering

3.Book, cancel, re-book slots

4.View bookings & notifications

User Flow: Login → Select categories → Choose technician → Book → View/Cancel/Re-book
Technician Flow: Login → View bookings → View notifications

Run

Backend:
npm install
npm start

Frontend:
npm install
npm run dev

URLs:
Backend: https://prnv.onrender.com/

Frontend: https://prnv-sepia.vercel.app/

Demo Login: anu@gmail.com / 123456

Booking Status: BOOKED | CANCELLED | EXPIRED

Notes: Backend must run first, JWT via localStorage, slot conflicts handled server-side.