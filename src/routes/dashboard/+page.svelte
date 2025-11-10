<script>
  import { auth } from '$lib/auth/store';
  import { goto } from '$app/navigation';

  function handleLogout() {
    $auth.logout();
    goto('/login');
  }

  // Redirect to login if not authenticated
  $: if (!$auth.isAuthenticated && typeof window !== 'undefined') {
    goto('/login');
  }
</script>

<div class="min-h-screen bg-gray-50">
  <nav class="bg-white shadow-sm">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 justify-between">
        <div class="flex items-center">
          <h1 class="text-xl font-bold text-gray-900">Project Music Cloud</h1>
        </div>
        <div class="flex items-center space-x-4">
          <span class="text-sm text-gray-700">{$auth.user?.email}</span>
          <button
            on:click={handleLogout}
            class="inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  </nav>

  <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <h2 class="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h2>
    <p class="mt-2 text-base text-gray-600">
      Welcome, <span class="font-semibold">{$auth.user?.email}</span>!
    </p>

    <div class="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <!-- Placeholder cards for future features -->
      <div class="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
        <h3 class="text-lg font-semibold text-gray-900">Music Library</h3>
        <p class="mt-2 text-sm text-gray-600">Access your music collection</p>
      </div>
      <div class="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
        <h3 class="text-lg font-semibold text-gray-900">Playlists</h3>
        <p class="mt-2 text-sm text-gray-600">Create and manage playlists</p>
      </div>
      <div class="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-900/5">
        <h3 class="text-lg font-semibold text-gray-900">Settings</h3>
        <p class="mt-2 text-sm text-gray-600">Manage your account settings</p>
      </div>
    </div>
  </div>
</div>
