# AuthNextJS

A full-stack authentication app built with Next.js App Router, MongoDB, JWT cookies, and Mailtrap email flows.

This project includes:

- user signup
- email verification
- login and logout
- protected profile route
- forgot password email flow
- password reset with token

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- MongoDB with Mongoose
- JWT
- bcryptjs
- Nodemailer
- Mailtrap
- Tailwind CSS

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create your environment file

Create a file named `.env` in the project root and add the following variables:

```env
MONGO_URI=your_mongodb_connection_string
TOKEN_SECRET=your_super_secret_jwt_key
MAILTRAP_USER=your_mailtrap_username
MAILTRAP_PASSWORD=your_mailtrap_password
DOMAIN=http://localhost:3000
```

### Environment Variables

- `MONGO_URI`: MongoDB connection string used by Mongoose
- `TOKEN_SECRET`: secret key used to sign and verify JWT tokens
- `MAILTRAP_USER`: Mailtrap SMTP username
- `MAILTRAP_PASSWORD`: Mailtrap SMTP password
- `DOMAIN`: base app URL used in verification and reset email links

### 3. Run the development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Authentication Flow

### Signup

When a user signs up:

- the password is hashed with `bcryptjs`
- the user is stored in MongoDB
- a verification email is sent through Mailtrap

### Email Verification

The app stores a verification token and expiry in the user document.  
When the user opens the verification link, the account is marked as verified.

### Login

When login succeeds:

- the app creates a JWT
- the JWT is stored in an HTTP-only cookie named `token`
- protected routes can then access the logged-in user

### Forgot Password

When a user requests a password reset:

- a reset token is generated and saved to the database
- a reset email is sent using Mailtrap
- the user can set a new password from the reset page

## App Routes

### Pages

- `/`
- `/signup`
- `/login`
- `/profile`
- `/forgotpassword`
- `/verifymail`
- `/resetpassword`

### API Routes

- `POST /api/users/signup`
- `POST /api/users/login`
- `GET /api/users/logout`
- `GET /api/users/me`
- `POST /api/users/verifymail`
- `POST /api/users/forgotPasswordMail`
- `POST /api/users/resetpassword`

## Notes

- MongoDB must be reachable before the app can use the auth routes.
- Mail delivery is configured for Mailtrap SMTP in `helpers/mailer.ts`.
- Auth protection is handled with the JWT cookie and the route guard in `proxy.ts`.

## Project Structure

```text
app/
  api/users/
  login/
  signup/
  profile/
  forgotpassword/
  resetpassword/
  verifymail/
db/
helpers/
models/
```

## Connect With Me

Built by VikramAditya Gorai.

- Portfolio: [vikramadityagorai.com](https://vikramadityagorai.com)
- LinkedIn: [munmun-gorai](https://www.linkedin.com/in/munmun-gorai-b494b2294)
- X: [Vikram_Aditya_G](https://x.com/Vikram_Aditya_G)
- Google Developer Profile: [Vikramaditya01](https://g.dev/Vikramaditya01)

## License

This project is for learning and development use.
