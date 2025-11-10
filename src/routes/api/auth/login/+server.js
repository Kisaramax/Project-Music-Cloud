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

    // Check if user exists
    const user = users.get(email);
    if (!user) {
      return json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Verify password (in real app, use proper password hashing)
    if (user.password !== password) {
      return json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Generate a simple token (in real app, use JWT)
    const token = Buffer.from(`${email}:${Date.now()}`).toString('base64');

    return json({
      user: {
        email: user.email,
        id: user.id
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    return json(
      { message: 'An error occurred during login' },
      { status: 500 }
    );
  }
}
