import { writable } from 'svelte/store';

// Create an auth store to manage user state
function createAuthStore() {
  const { subscribe, set, update } = writable({
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null
  });

  return {
    subscribe,
    login: async (email, password) => {
      update(state => ({ ...state, loading: true, error: null }));
      try {
        // Simulate API call
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.message || 'Login failed');
        }

        const { user, token } = await response.json();
        localStorage.setItem('auth_token', token);
        set({ user, isAuthenticated: true, loading: false, error: null });
        return { success: true };
      } catch (error) {
        update(state => ({ ...state, loading: false, error: error.message }));
        return { success: false, error: error.message };
      }
    },

    signup: async (email, password) => {
      update(state => ({ ...state, loading: true, error: null }));
      try {
        const response = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.message || 'Signup failed');
        }

        const { user, token } = await response.json();
        localStorage.setItem('auth_token', token);
        set({ user, isAuthenticated: true, loading: false, error: null });
        return { success: true };
      } catch (error) {
        update(state => ({ ...state, loading: false, error: error.message }));
        return { success: false, error: error.message };
      }
    },

    logout: () => {
      localStorage.removeItem('auth_token');
      set({ user: null, isAuthenticated: false, loading: false, error: null });
    },

    clearError: () => {
      update(state => ({ ...state, error: null }));
    },

    setLoading: (loading) => {
      update(state => ({ ...state, loading }));
    }
  };
}

export const auth = createAuthStore();
