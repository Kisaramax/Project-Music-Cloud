# Project Music Cloud - Authentication System

A SvelteKit-based authentication system for Project Music Cloud with login and signup pages.

## Features

- **Login Page** (`/routes/login/+page.svelte`)
  - Email/password form validation
  - Remember me functionality
  - Forgot password link
  - Error handling and display
  - Responsive design

- **Signup Page** (`/routes/signup/+page.svelte`)
  - Email/password/confirm password form
  - Real-time password strength indicator
  - Form validation with detailed error messages
  - Terms and conditions checkbox
  - Password strength requirements:
    - At least 8 characters
    - At least one uppercase letter
    - At least one lowercase letter
    - At least one number
  - Responsive design

- **Security Features**
  - Input sanitization to prevent XSS
  - CSRF-safe form submissions
  - Password strength validation
  - Email format validation
  - Error messages for failed auth attempts and duplicate emails

- **Authentication API**
  - `/api/auth/login` - Login endpoint
  - `/api/auth/signup` - Signup endpoint
  - Authentication state management with Svelte stores
  - Token-based authentication

## Project Structure

```
src/
├── routes/
│   ├── +layout.svelte         # Main layout
│   ├── +page.svelte           # Home page
│   ├── login/
│   │   └── +page.svelte       # Login page
│   ├── signup/
│   │   └── +page.svelte       # Signup page
│   ├── dashboard/
│   │   └── +page.svelte       # Dashboard (protected)
│   └── api/auth/
│       ├── login/
│       │   └── +server.js     # Login endpoint
│       └── signup/
│           └── +server.js     # Signup endpoint
├── lib/
│   ├── auth/
│   │   └── store.js           # Auth state management
│   └── utils/
│       └── validation.js      # Form validation utilities
├── app.html                    # HTML template
└── app.css                     # Tailwind CSS styles
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Usage

### Login
- Navigate to `/login`
- Enter email and password
- Optional: Check "Remember me" to save your email for next time
- Click "Sign in"

### Signup
- Navigate to `/signup`
- Enter email, password, and confirm password
- Check password strength indicator
- Accept terms and conditions
- Click "Create account"

## API Endpoints

### POST /api/auth/login
Login with email and password.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Response (Success):**
```json
{
  "user": {
    "id": "user_12345",
    "email": "user@example.com"
  },
  "token": "base64_encoded_token"
}
```

**Response (Error):**
```json
{
  "message": "Invalid email or password"
}
```

### POST /api/auth/signup
Create a new account.

**Request:**
```json
{
  "email": "newuser@example.com",
  "password": "SecurePass123"
}
```

**Response (Success):**
```json
{
  "user": {
    "id": "user_12345",
    "email": "newuser@example.com"
  },
  "token": "base64_encoded_token"
}
```

**Response (Error):**
```json
{
  "message": "Email already exists"
}
```

## Validation Rules

### Email
- Required
- Must be a valid email format (contains @ and .)

### Password (Login)
- Required

### Password (Signup)
- Required
- Minimum 8 characters
- Must contain at least one uppercase letter (A-Z)
- Must contain at least one lowercase letter (a-z)
- Must contain at least one number (0-9)

### Confirm Password
- Required
- Must match password field

### Terms Agreement
- Required to be checked on signup

## Form Validation

The application includes comprehensive form validation:

- **Real-time validation**: Errors clear as user corrects them
- **Input sanitization**: All inputs are sanitized to prevent XSS attacks
- **Password strength indicator**: Visual feedback on password strength
- **Password match indicator**: Shows when passwords match
- **Server-side validation**: Additional validation on API endpoints

## Styling

The project uses **Tailwind CSS** for styling with:
- Responsive design (mobile, tablet, desktop)
- Accessible form components
- Error state styling
- Loading states with spinners
- Consistent color scheme (blue primary color)

## Authentication State

The app uses a Svelte store to manage authentication state:

```javascript
import { auth } from '$lib/auth/store';

// Login
const result = await $auth.login(email, password);

// Signup
const result = await $auth.signup(email, password);

// Logout
$auth.logout();

// Access state
console.log($auth.isAuthenticated);
console.log($auth.user);
console.log($auth.error);
```

## Security Considerations

### Current Implementation
- Input sanitization
- Form validation
- Token-based authentication
- SvelteKit's built-in CSRF protection

### Production Recommendations
1. **Use a proper authentication service**: Integrate with Supabase, Firebase, or Auth0
2. **Hash passwords**: Use bcrypt, Argon2, or similar for password hashing
3. **Use JWT tokens**: Implement proper JWT token generation and verification
4. **HTTPS only**: Use HTTPS in production
5. **Secure cookies**: Store tokens in secure, HttpOnly cookies
6. **Rate limiting**: Implement rate limiting on auth endpoints
7. **Email verification**: Add email verification on signup
8. **Password reset**: Implement secure password reset flow
9. **2FA support**: Consider adding two-factor authentication

## Future Enhancements

- [ ] Email verification flow
- [ ] Password reset functionality
- [ ] Two-factor authentication (2FA)
- [ ] Social login (Google, GitHub, etc.)
- [ ] User profile management
- [ ] Session management
- [ ] Refresh token handling
- [ ] Role-based access control (RBAC)

## Environment Variables

Create a `.env` file for configuration (if needed):

```
VITE_API_BASE_URL=http://localhost:5173
```

## Troubleshooting

### API calls not working
- Ensure the development server is running
- Check that fetch requests are hitting the correct endpoints
- Verify CORS is not blocking requests (unlikely for same-origin)

### Tailwind styles not applying
- Ensure Tailwind CSS is properly configured
- Run `npm run dev` to rebuild CSS
- Clear browser cache if styles don't update

### State not persisting
- The auth store is in-memory only in this implementation
- For production, implement proper session management
- Consider using localStorage or cookies for persistence

## License

Private - Project Music Cloud
