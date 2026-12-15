# Student Profile & Secure Account Management API

A REST API where students can register, log in, upload a profile picture, receive a welcome email and view their own profile. Administrators can view and delete students. There is no frontend.

## Technologies

| Library | Purpose |
|---|---|
| Node.js, Express.js | Server and routing |
| MongoDB Atlas, Mongoose | Database and data models |
| bcrypt | Password hashing |
| jsonwebtoken (JWT) | Login tokens (15-minute expiry) |
| Multer | Receives uploaded files (memory storage) |
| Cloudinary | Stores profile pictures online |
| Nodemailer | Sends the welcome email |
| Helmet | Security headers |
| CORS | Allows only `http://localhost:3000` |
| express-rate-limit | Limits login attempts |
| express-validator | Validates input |
| dotenv, nodemon | Environment variables, auto-restart |

## Setup

1. Install [Node.js](https://nodejs.org) (LTS version).
2. Install the packages:
   ```
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in your own values (see below).
4. Create the admin account (run once):
   ```
   node seedAdmin.js
   ```
5. Start the server:
   ```
   npm run dev
   ```
   The API runs on `http://localhost:5000`.

## Environment variables

| Variable | Description |
|---|---|
| `PORT` | Server port (5000) |
| `MONGO_URI` | MongoDB Atlas connection string |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Cloudinary account keys (the key needs upload permission) |
| `JWT_SECRET` | Long random string used to sign tokens |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS` | SMTP settings of a test mail account (for Gmail use an App Password) |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Login used by `seedAdmin.js` (password: 8+ characters) |

Never commit the `.env` file. It is listed in `.gitignore`.

## API endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public (5 requests per 15 minutes) |
| GET | `/api/student/profile` | Authenticated |
| PATCH | `/api/student/profile-image` | Authenticated |
| GET | `/api/admin/students` | Admin |
| DELETE | `/api/admin/students/:id` | Admin |

Send the token as `Authorization: Bearer <token>`.

### Register

`POST /api/auth/register` with `multipart/form-data`:

| Field | Type | Rules |
|---|---|---|
| `name` | text | at least 2 characters |
| `email` | text | valid and unique |
| `password` | text | 8 to 72 characters |
| `course` | text | required |
| `profileImage` | file | optional, JPG/JPEG/PNG, maximum 2 MB |

### Login

`POST /api/auth/login` with JSON:

```json
{ "email": "student@example.com", "password": "password123" }
```

The response contains a `token`.

### Update profile picture

`PATCH /api/student/profile-image` with `multipart/form-data` and one file field named `profileImage`.

## Roles and permissions

| Permission | Student | Admin |
|---|---|---|
| Login | Yes | Yes |
| View own profile | Yes | Yes |
| Update own picture | Yes | Yes |
| View all students | No | Yes |
| Delete student | No | Yes |

New registrations always receive the `student` role. The admin account is created only by `seedAdmin.js`.

## Expected status codes

| Test case | Status |
|---|---|
| Successful registration | 201 |
| Successful login | 200 |
| Invalid email format | 400 |
| Incorrect password | 401 |
| Missing JWT token | 401 |
| Student accessing admin route | 403 |
| Duplicate registration | 409 |
| Image larger than 2 MB | 413 |
| Unsupported file type | 400 |
| Sixth login request within 15 minutes | 429 |

## Project structure

```
student-management-api/
├── config/        db.js, cloudinary.js, mailer.js
├── controllers/   authController.js, studentController.js, adminController.js
├── middleware/    authMiddleware.js, roleMiddleware.js, uploadMiddleware.js,
│                  validationMiddleware.js, rateLimitMiddleware.js
├── models/        Student.js
├── routes/        authRoutes.js, studentRoutes.js, adminRoutes.js
├── utils/         uploadImage.js, sendWelcomeEmail.js
├── .env.example
├── .gitignore
├── package.json
├── seedAdmin.js
├── server.js
└── README.md
```

The project follows the MVC pattern: models hold the data structure, controllers hold the logic, routes connect URLs to controllers, and middleware runs checks before the controller.

## Security

- Passwords are hashed with bcrypt and never returned in any response.
- JWT access tokens expire after 15 minutes; the secret is stored in `.env`.
- Helmet adds security headers; CORS allows only `http://localhost:3000`.
- Login is limited to 5 requests per 15 minutes per IP.
- Input is validated with express-validator, and uploads are limited by type and size.
- Server errors return a generic message; details are logged only on the server.

## Testing

All endpoints were tested with Postman. Screenshots of successful and unsuccessful requests are included with the submission.

## Author

Nisha Nazar