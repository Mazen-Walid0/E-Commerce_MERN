# E-Commerce Back-end

Backend REST API for the E-Commerce application built with **Node.js**, **Express (v5)**, **TypeScript**, **Mongoose**, **bcrypt**, and **JWT** (ES Modules).

## Tech Stack
- **Runtime & Framework:** Node.js, Express (`type: "module"`)
- **Language:** TypeScript (`tsx` for dev watch mode, `tsc --noEmit` for type-checking)
- **Database:** MongoDB with Mongoose
- **Auth & Security:** `bcrypt` (password hashing), `jsonwebtoken` (JWT signing & verification)

## Prerequisites
- Node.js (LTS)
- npm
- MongoDB instance (local or Atlas)

## Setup & Installation
1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the project root (`E-Commerce-Back-end/.env`) — keep it ignored by Git and never commit real secrets:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_generated_secret_key
   JWT_EXPIRES_IN=48h
   ```
   > Generate a strong `JWT_SECRET` locally (e.g., `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`). Do not reuse keys shared in chats or commits.

## Available Scripts
- **Run in development (watch mode):**
  ```bash
  npm run dev
  ```
- **Type-check TypeScript:**
  ```bash
  npm run typecheck
  ```

## Project Structure (Expected)
```text
src/
  index.ts
```