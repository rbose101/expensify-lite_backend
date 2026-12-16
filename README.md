# Expensify Lite API

REST API for [Expensify Lite](https://github.com/rbose101/expensify-lite), a personal finance app.

## Features

- JWT authentication (tokens last 7 days) with bcrypt password hashing
- Transactions, categories and budgets for each user
- Default categories (Food, Transport, Salary) on registration
- Rate limiting on login and registration
- Security headers (Helmet), CORS and structured logging (Pino)

## Tech stack

Node.js, Express 5, MongoDB with Mongoose

## Project structure

```
├── config/        # CORS, logger, database
├── Controllers/   # Request handlers
├── middleware/    # Authentication, rate limiting
├── Models/        # Mongoose schemas
├── Routes/        # API routes
└── index.js       # Entry point
```

## Getting started

```bash
git clone https://github.com/rbose101/expensify-lite_backend.git
cd expensify-lite_backend
npm install
```

Create a `.env` file:

```
PORT=3000
DB_URL=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5500
LOG_LEVEL=info
```

Start the server:

```bash
npm start
```

## API

Base path: `/api`. Protected routes need the header `Authorization: Bearer <token>`.

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/users/register` | No | Create an account |
| POST | `/users/login` | No | Log in and get a token |
| GET | `/users/me` | Yes | Current user |
| PATCH | `/users` | Yes | Update profile or password |
| GET | `/transactions` | Yes | List transactions |
| POST | `/transactions` | Yes | Add a transaction |
| PATCH | `/transactions/:id` | Yes | Update a transaction |
| DELETE | `/transactions/:id` | Yes | Delete a transaction |
| GET | `/categories` | Yes | List categories |
| POST | `/categories` | Yes | Add a category |
| PATCH | `/categories/:id` | Yes | Update a category |
| DELETE | `/categories/:id` | Yes | Delete a category |
| GET | `/budgets` | Yes | List budgets |
| POST | `/budgets` | Yes | Add a budget |
| PATCH | `/budgets/:id` | Yes | Update a budget |
| DELETE | `/budgets/:id` | Yes | Delete a budget |

The list endpoints return data for the user in the token.

## Deployment (Render)

- Build command: `npm install`
- Start command: `npm start`
- Set `DB_URL`, `JWT_SECRET` and `NODE_ENV=production` under **Environment**
