# Secure User Account & Password Recovery API

A REST API for user registration with a profile picture, email verification, login, and password recovery. Built with Node.js, Express.js and MongoDB Atlas.

## Technologies
Node.js, Express.js, MongoDB Atlas, Mongoose, Multer, Cloudinary, Nodemailer, bcrypt, JWT, crypto, express-validator, Helmet, CORS, dotenv.

## Setup
1. Install Node.js.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and fill in your own values.
4. Run `npm run dev`. The server starts on `http://localhost:5000`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register and upload image |
| GET | `/api/auth/verify/:token` | Verify email |
| POST | `/api/auth/login` | Login after verification |
| POST | `/api/auth/forgot-password` | Request reset token |
| POST | `/api/auth/reset-password/:token` | Set new password |

## How it works

![Application flow diagram](docs/application-flow.png)

- Passwords are hashed with bcrypt.
- Images (JPG, JPEG, PNG, max 2 MB) are uploaded to Cloudinary.
- Verification and reset tokens are created with `crypto`. Only their SHA-256 hash and a 15-minute expiry are stored in the database. The real token exists only in the email.
- Used tokens are removed, so they cannot be used again.
- Login is blocked until the email is verified.
- Forgot password sends the same reply whether or not the email is registered.

## Screenshots
Screenshots of the Postman tests, MongoDB records, Cloudinary upload and test emails are in the `screenshots/` folder.

## Author
Nisha Nazar