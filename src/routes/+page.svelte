<script>
  import { auth } from '$lib/auth/store';
  import { goto } from '$app/navigation';

  function handleLogout() {
    $auth.logout();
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
          {#if $auth.isAuthenticated}
            <span class="text-sm text-gray-700">{$auth.user?.email}</span>
            <button
              on:click={handleLogout}
              class="inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Logout
            </button>
          {:else}
            <a
              href="/login"
              class="inline-flex items-center rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Sign in
            </a>
          {/if}
        </div>
      </div>
    </div>
  </nav>

  <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="text-center">
      <h2 class="text-4xl font-bold tracking-tight text-gray-900">
        Welcome to Project Music Cloud
      </h2>
      <p class="mt-4 text-lg text-gray-600">
        {#if $auth.isAuthenticated}
          You are logged in as <span class="font-semibold">{$auth.user?.email}</span>
        {:else}
          Please sign in or create an account to get started
        {/if}
      </p>

      {#if !$auth.isAuthenticated}
        <div class="mt-8 flex gap-4 justify-center">
          <a
            href="/login"
            class="inline-flex items-center rounded-md bg-blue-600 px-6 py-3 text-base font-medium text-white hover:bg-blue-700"
          >
            Sign In
          </a>
          <a
            href="/signup"
            class="inline-flex items-center rounded-md border border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-700 hover:bg-gray-50"
          >
            Create Account
          </a>
        </div>
      {/if}
    </div>
  </div>
</div>
