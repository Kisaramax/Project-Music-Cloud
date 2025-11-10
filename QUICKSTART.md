# Quick Start Guide

## 🚀 Get Started in 3 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:5173`

### 3. Test the Authentication

#### Create an Account
1. Go to http://localhost:5173/signup
2. Enter an email (e.g., `user@example.com`)
3. Enter password: `TestPass123` (meets all requirements)
4. Confirm password: `TestPass123`
5. Check the terms checkbox
6. Click "Create account"
7. You'll be redirected to the dashboard

#### Login
1. Go to http://localhost:5173/login
2. Enter the same email and password
3. Optionally check "Remember me"
4. Click "Sign in"
5. You'll be redirected to the dashboard

#### Logout
1. Click the "Logout" button in the navbar
2. You'll return to the home page

## 📁 Key Files

- **Login**: `/src/routes/login/+page.svelte`
- **Signup**: `/src/routes/signup/+page.svelte`
- **API Endpoints**: `/src/routes/api/auth/`
- **Validation**: `/src/lib/utils/validation.js`
- **Auth Store**: `/src/lib/auth/store.js`

## ✅ Password Requirements

To pass validation, password must:
- ✓ Be at least 8 characters long
- ✓ Contain at least one uppercase letter (A-Z)
- ✓ Contain at least one lowercase letter (a-z)
- ✓ Contain at least one number (0-9)

Example valid password: `SecurePass123`

## 🔍 Available Routes

| Route | Purpose |
|-------|---------|
| `/` | Home page |
| `/login` | Login page |
| `/signup` | Sign up page |
| `/dashboard` | Dashboard (protected - redirects to login) |
| `/forgot-password` | Password reset page (mock) |
| `/terms` | Terms and conditions |

## 📚 Documentation

- **README.md** - Full documentation and features
- **IMPLEMENTATION.md** - Technical implementation details
- **FEATURES.md** - Complete feature list
- **QUICKSTART.md** - This file

## 🔧 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Format code
npm run format

# Lint code
npm run lint
```

## 🎨 Tech Stack

- **Frontend**: SvelteKit + Svelte
- **Styling**: Tailwind CSS
- **Validation**: Custom utility functions
- **State Management**: Svelte Stores
- **API**: SvelteKit server routes

## 💡 Tips

1. **Remember Me**: Check the box on login to save your email
2. **Password Strength**: Watch the color bar on signup to see strength
3. **Real-time Validation**: Errors clear as you fix them
4. **Responsive**: Resize your browser to see mobile/tablet views
5. **Mock Database**: User data is stored in memory (resets on server restart)

## ⚠️ Important Notes

This is a **development/demo implementation**:
- ❌ Passwords are NOT hashed
- ❌ Tokens are NOT JWT (just base64)
- ❌ User data is stored in memory (resets on restart)
- ❌ Not suitable for production

For production, you should:
1. Use a real auth service (Supabase, Firebase, etc.)
2. Hash passwords with bcrypt
3. Generate and verify JWT tokens
4. Use a proper database
5. Add email verification
6. Implement proper session management

## 🚨 Troubleshooting

### App won't start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Port 5173 already in use
The app will try port 5174, 5175, etc.

### Tailwind styles not showing
1. Wait for Vite to rebuild
2. Clear browser cache (Ctrl+Shift+Del)
3. Hard refresh (Ctrl+Shift+R)

### Can't login after signup
1. Check browser console for errors
2. Verify email matches
3. Server must still be running (data is in-memory)

## 📞 Support

For detailed information, see:
- **Features**: FEATURES.md
- **Implementation**: IMPLEMENTATION.md
- **Full Guide**: README.md

## 🎓 Learn More

- SvelteKit: https://kit.svelte.dev
- Svelte: https://svelte.dev
- Tailwind CSS: https://tailwindcss.com

---

Happy coding! 🎉
