# Lab 4: Secure Connect and Communication Platform

A backend web application built with Node.js, Express, MongoDB, JWT authentication, Role-Based Access Control (RBAC), Socket.IO room chat, and Node.js EventEmitter logging.

## Features
- User signup and login with `bcrypt` password hashing
- Stateless authentication using JSON Web Tokens (`jsonwebtoken`)
- Role-Based Access Control (`user` and `admin` roles)
- Protected CRUD API for personal notes (users can manage their own notes; admins can view or manage all notes)
- Real-time room-based chat using `socket.io`
- Event logging for auth, notes, and chat actions using Node.js `EventEmitter`

## Folder Structure
```text
.
├── controllers/
│   ├── authController.js
│   └── noteController.js
├── db/
│   └── connect.js
├── middlewares/
│   ├── checkRole.js
│   └── verifyToken.js
├── models/
│   ├── noteModel.js
│   └── userModel.js
├── routes/
│   ├── auth.js
│   └── notes.js
├── socket/
│   └── chatHandler.js
├── utils/
│   └── loggerEvents.js
├── .env.example
├── chatClient.js
├── index.js
└── package.json
```

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. (Optional) Copy `.env.example` to `.env` and update `MONGO_URI` and `JWT_SECRET` if needed.
3. Make sure MongoDB is running locally or use your MongoDB Atlas URI in `.env` (if neither is reachable, it automatically falls back to an embedded local MongoDB instance via `mongodb-memory-server`).
4. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

### Auth Routes (`/api/auth`)
- `POST /api/auth/signup` - Register a new user (`username`, `email`, `password`, optional `role`)
- `POST /api/auth/login` - Login and get JWT token (`email`, `password`)
- `GET /api/auth/me` - Get logged-in user profile (requires `Bearer <token>`)
- `GET /api/auth/users` - Get all users (requires `admin` role)

### Notes Routes (`/api/notes`)
All routes require `Authorization: Bearer <token>` header.
- `GET /api/notes` - Get notes created by the logged-in user
- `POST /api/notes` - Create a note (`title`, `content`, optional `category`)
- `GET /api/notes/:id` - Get a single note by ID
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note
- `GET /api/notes/all` - Get all users' notes (requires `admin` role)

## Testing Real-Time Chat
Start the server in one terminal (`npm start`) and run the test client in another terminal:
```bash
npm run chat-test
```

## Author
- **Name:** Himanshu
- **Roll No:** 2501010109

