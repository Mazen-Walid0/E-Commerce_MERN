# E-Commerce Back-end

Backend REST API for the E-Commerce application. The project uses Node.js,
Express, TypeScript, MongoDB, Mongoose, bcrypt, and JSON Web Tokens.

## Tech stack

- **Runtime:** Node.js (20.6+; an active LTS version is recommended)
- **Framework:** Express 5
- **Language:** TypeScript
- **Database:** MongoDB with Mongoose
- **Password hashing:** bcrypt
- **Authentication token:** jsonwebtoken
- **Modules:** ECMAScript Modules (`type: "module"`)

## Requirements

Before running the project, install:

- Node.js 20.6 or newer
- npm
- A running MongoDB instance, either local or hosted on MongoDB Atlas

## Installation

From the project root, install the dependencies:

```bash
npm install
```

## Environment variables

Create a `.env` file in the project root. The file is ignored by Git and must
not contain values that are committed or shared publicly.

```env
PORT=3001
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
JWT_SECRET=a7e46efd15a0882e77b62dbdcf7a6b936f81705777b288c2d8a0cb80e20b7f858a01f0bb081b75023cbb7c9ef7dea5a40f94a545d02173ab6a614100e2ce546f
JWT_EXPIRES_IN=48h
```

### Environment variable reference

| Variable | Description |
| --- | --- |
| `PORT` | Port used by the Express server. |
| `NODE_ENV` | Current application environment. |
| `MONGO_URI` | MongoDB connection string used by Mongoose. |
| `JWT_SECRET` | Secret used to sign JWTs. |
| `JWT_EXPIRES_IN` | JWT expiration duration, for example `48h`. |

Generate a strong secret locally if needed:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## Available scripts

Start the server in development mode with automatic restart on file changes:

```bash
npm run dev
```

Run the TypeScript type checker without generating files:

```bash
npm run typecheck
```

When the server starts successfully, it listens at:

```text
http://localhost:<PORT>
```

## API endpoints

### Register a user

```http
POST /user/register
Content-Type: application/json
```

Request body:

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

The password is hashed with bcrypt before the user is saved. On success, the
API returns a JWT and status `201`. If the email already exists, it returns
status `400`.

### Log in

```http
POST /user/login
Content-Type: application/json
```

Request body:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

On successful authentication, the API returns a JWT and status `200`. If the
credentials are incorrect, it returns status `400`.

## Project structure

```text
src/
├── index.ts                  # Creates the Express app and connects to MongoDB
├── models/
│   └── userModel.ts          # User Mongoose schema and model
├── routes/
│   └── userRoute.ts          # Register and login routes
└── services/
    └── userService.ts        # User registration, login, hashing, and JWT creation
```

## Security notes

- Never commit `.env` or real JWT secrets.
- Use a different `JWT_SECRET` for each environment.
- Use HTTPS and stronger request validation before deploying to production.
- The current API creates JWTs for registration and login; protected routes and
  JWT verification middleware should be added when authenticated endpoints are introduced.
