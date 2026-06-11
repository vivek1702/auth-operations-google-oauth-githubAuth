# Authentication Operations

A collection of authentication implementations built using Node.js, Express, React, JWT, Google OAuth, and GitHub OAuth.

## Features

### JWT Authentication

- User Registration
- User Login
- Password Hashing using bcrypt
- JWT Token Generation
- Protected Routes
- Authorization Middleware

### Google OAuth Authentication

- Sign in with Google
- OAuth 2.0 Authentication Flow
- User Profile Retrieval
- Secure Login Process

### GitHub OAuth Authentication

- Sign in with GitHub
- OAuth Authentication Flow
- User Profile Retrieval
- Secure Third-Party Authentication

---

## Project Structure

```text
Authentication backend/
│
├── OAUTH/
│   ├── oauth-server/
│   └── oauth-frontend/
│
├── jwtAuth/
│   ├── backend/
│   └── AuthFrontend/
│
├── package.json
├── package-lock.json
└── README.md
```

---

## Technologies Used

### Backend

- Node.js
- Express.js
- JWT
- bcrypt
- Google OAuth 2.0
- GitHub OAuth

### Frontend

- React
- React Router DOM
- Axios

---

## Authentication Flows Covered

### JWT Authentication

1. User registers.
2. Password is hashed and stored.
3. User logs in.
4. Server generates a JWT token.
5. Client stores the token.
6. Protected routes verify the token before granting access.

### Google OAuth Authentication

1. User clicks "Sign in with Google".
2. Google authenticates the user.
3. Access token/profile information is returned.
4. Application creates or authenticates the user session.

### GitHub OAuth Authentication

1. User clicks "Sign in with GitHub".
2. GitHub authenticates the user.
3. User profile information is retrieved.
4. Application creates or authenticates the user session.

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd Authentication-backend
```

Install dependencies:

```bash
npm install
```

Install dependencies for individual projects:

```bash
cd OAUTH
npm install
```

```bash
cd jwtAuth
npm install
```

---

## Environment Variables

Create a `.env` file inside the backend projects.

Example:

```env
PORT=5000

JWT_SECRET=your_jwt_secret

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

**Important:** Never commit `.env` files or secrets to GitHub.

---

## Running the Projects

### JWT Authentication Backend

```bash
cd jwtAuth/backend
node index.js
```

### OAuth Backend (Google & GitHub)

```bash
cd OAUTH/oauth-server
node index.js
```

### Frontend

```bash
npm run dev
```

---

## What This Repository Demonstrates

- Authentication Fundamentals
- JWT-Based Authorization
- Middleware Implementation
- Secure Password Storage
- Google OAuth Integration
- GitHub OAuth Integration
- Frontend and Backend Communication
- Environment Variable Management
- Secure Authentication Practices

---

## Author

Vivek Singh
