import { json } from '@sveltejs/kit';
import { users } from '$lib/auth/users.js';

export async function POST({ request }) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validate inputs
    if (!email || !password) {
      return json(
        { message: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    if (users.has(email)) {
      return json(
        { message: 'Email already exists. Please try logging in or use a different email.' },
        { status: 409 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return json(
        { message: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate password strength (in real app, use bcrypt or similar)
    if (password.length < 8) {
      return json(
        { message: 'Password must be at least 8 characters' },
        { status: 400 }
      );
    }

    // Create new user (in real app, hash the password!)
    const userId = `user_${Date.now()}`;
    users.set(email, {
      id: userId,
      email,
      password, // WARNING: Never store plain text passwords in production!
      createdAt: new Date().toISOString()
    });

    // Generate a simple token (in real app, use JWT)
    const token = Buffer.from(`${email}:${Date.now()}`).toString('base64');

    return json({
      user: {
        email,
        id: userId
      },
      token
    });
  } catch (error) {
    console.error('Signup error:', error);
    return json(
      { message: 'An error occurred during signup' },
      { status: 500 }
    );
  }
}
