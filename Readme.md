# Secure Connect and Communication Platform

A secure backend application built using **Node.js, Express.js, MongoDB, JWT, and Socket.IO**. The project demonstrates secure user authentication, role-based access control, protected Notes API operations, event-driven programming, and real-time communication.

## Features

- **User Authentication:** User signup and login with password hashing using bcrypt.
- **JWT Authentication:** Secure token generation and verification using JSON Web Tokens.
- **Protected Routes:** Restricts access to authenticated users.
- **Role-Based Access Control (RBAC):** Supports user and admin roles with different access permissions.
- **Secure Notes API:** Create, read, update, and delete personal notes.
- **Real-Time Chat:** Enables multiple authenticated users to communicate using Socket.IO.
- **Chat Rooms:** Users join a common `general` room to exchange messages.
- **Event-Driven Programming:** Uses Node.js EventEmitter to handle note creation, updates, and deletion.
- **Environment Variables:** Uses dotenv to manage sensitive configuration.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Server-side runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Database |
| Mongoose | MongoDB object modeling |
| bcrypt | Password hashing |
| jsonwebtoken | JWT authentication |
| dotenv | Environment variable management |
| Socket.IO | Real-time communication |
| EventEmitter | Event-driven programming |

## Project Structure

```text
Web-Dev-III-Assignment-4/
│
├── database/
│   └── mongodb.js
│
├── models/
│   ├── User.js
│   └── Note.js
│
├── routes/
│   ├── authRoutes.js
│   └── noteRoutes.js
│
├── controllers/
│   ├── authController.js
│   └── noteController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── errorHandler.js
│
├── utils/
│   └── eventEmitter.js
│
├── screenshots/
├── .env
├── .gitignore
├── package.json
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/srimehul18/Web-Dev---III-Assignment-4.git
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Replace the placeholder values with your own MongoDB connection string and a strong JWT secret.

### 4. Start the server

For development:

```bash
npm run dev
```

Or run directly:

```bash
npm start
```

The server runs at:

`http://localhost:5000`

## API Endpoints

### Authentication Routes

Base URL: `/api/auth`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/signup` | Register a new user | Public |
| POST | `/login` | Authenticate user and generate JWT | Public |
| GET | `/profile` | Access user profile | Protected |
| GET | `/admin` | Access admin-only route | Admin only |

### Notes Routes

Base URL: `/api/notes`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/` | Create a note | Protected |
| GET | `/` | Retrieve logged-in user's notes | Protected |
| PUT | `/:id` | Update a note | Protected |
| DELETE | `/:id` | Delete a note | Protected |

All Notes API requests require a valid JWT in the Authorization header:

```text
Authorization: Bearer <your_jwt_token>
```

Notes are associated with their respective users, ensuring that users can only access and manage their own notes.

## Real-Time Chat (Socket.IO)

The application uses Socket.IO to provide real-time, bidirectional communication between authenticated users.

**Connection:**
```text
http://localhost:5000
```

**Authentication:** Each connected client must provide a valid JWT token through the Socket.IO handshake.

**Chat Events:**

| Event | Description |
|---|---|
| `connection` | Triggered when a user connects |
| `chatMessage` | Used to send a chat message |
| `newMessage` | Broadcasts received messages to users in the room |
| `disconnect` | Triggered when a user disconnects |

**Example message payload:**

```json
{
  "text": "Hello! Testing real-time chat."
}
```

Authenticated users join the `general` room. Messages sent by one user are broadcast to all connected users in that room.

## EventEmitter

Node.js EventEmitter is used to implement event-driven functionality for Notes operations.

| Event | Description |
|---|---|
| `noteCreated` | Triggered when a new note is created |
| `noteUpdated` | Triggered when an existing note is updated |
| `noteDeleted` | Triggered when a note is deleted |

These events are handled using listeners defined in `utils/eventEmitter.js`.

## Testing

The application was tested using Postman.

Testing includes:

- Successful user registration and login.
- Password hashing and JWT generation.
- Accessing protected routes with valid tokens.
- Blocking unauthorized requests without tokens.
- Testing role-based access for normal users and admins.
- Performing all Notes CRUD operations.
- Verifying that users cannot modify other users' notes.
- Testing EventEmitter activity through server console logs.
- Connecting three authenticated users through Socket.IO.
- Sending and receiving real-time messages between connected users.

## Security Considerations

- Passwords are stored as bcrypt hashes rather than plain text.
- JWT tokens are verified before accessing protected resources.
- Role-based authorization restricts admin-only operations.
- Environment variables are used to protect database credentials and JWT secrets.
- `.env` and `node_modules` are excluded from version control.

## Learning Outcomes

This project demonstrates practical implementation of:

- Authentication and authorization.
- Password hashing and JWT-based authentication.
- Protected routes and RBAC.
- RESTful API design and CRUD operations.
- MongoDB database integration.
- Event-driven programming using EventEmitter.
- Real-time communication using WebSockets and Socket.IO.
- Environment variable management using dotenv.

---

**Lab 4 – Web Development III**  
**Project: Secure Connect and Communication Platform**
**By: Mehul Srivastava**