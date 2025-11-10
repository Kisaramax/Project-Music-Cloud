<script>
  import { goto } from '$app/navigation';
  import { auth } from '$lib/auth/store';
  import { validateLoginForm, sanitizeInput } from '$lib/utils/validation';

  let email = '';
  let password = '';
  let rememberMe = false;
  let errors = {};
  let loading = false;
  let submitError = '';

  $: isLoading = $auth.loading;

  async function handleSubmit(e) {
    e.preventDefault();
    errors = {};
    submitError = '';

    // Sanitize inputs
    const cleanEmail = sanitizeInput(email);
    const cleanPassword = sanitizeInput(password);

    // Validate form
    const validation = validateLoginForm(cleanEmail, cleanPassword);
    if (!validation.isValid) {
      errors = validation.errors;
      return;
    }

    // Attempt login
    const result = await $auth.login(cleanEmail, cleanPassword);
    if (result.success) {
      // Remember me functionality
      if (rememberMe) {
        localStorage.setItem('rememberEmail', cleanEmail);
      } else {
        localStorage.removeItem('rememberEmail');
      }
      goto('/dashboard');
    } else {
      submitError = result.error;
    }
  }

  function handleEmailChange(e) {
    email = e.target.value;
    if (errors.email) {
      errors.email = '';
    }
  }

  function handlePasswordChange(e) {
    password = e.target.value;
    if (errors.password) {
      errors.password = '';
    }
  }

  // Restore remembered email on mount
  import { onMount } from 'svelte';
  onMount(() => {
    const rememberedEmail = localStorage.getItem('rememberEmail');
    if (rememberedEmail) {
      email = rememberedEmail;
      rememberMe = true;
    }
  });
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
  <div class="w-full max-w-md space-y-8">
    <!-- Header -->
    <div class="text-center">
      <h2 class="mt-6 text-3xl font-bold tracking-tight text-gray-900">
        Sign in to your account
      </h2>
      <p class="mt-2 text-sm text-gray-600">
        Or
        <a href="/signup" class="font-medium text-blue-600 hover:text-blue-500">
          create a new account
        </a>
      </p>
    </div>

    <!-- Error Alert -->
    {#if submitError}
      <div class="rounded-md bg-red-50 p-4">
        <div class="flex">
          <div class="flex-shrink-0">
            <svg class="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-red-800">{submitError}</p>
          </div>
        </div>
      </div>
    {/if}

    <!-- Form -->
    <form on:submit={handleSubmit} class="space-y-6">
      <!-- Email Field -->
      <div>
        <label for="email" class="block text-sm font-medium leading-6 text-gray-900">
          Email address
        </label>
        <div class="mt-2">
          <input
            id="email"
            type="email"
            value={email}
            on:change={handleEmailChange}
            on:input={handleEmailChange}
            required
            class="block w-full rounded-md border-0 px-3 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 {errors.email ? 'ring-red-500 focus:ring-red-500' : ''}"
            placeholder="you@example.com"
          />
          {#if errors.email}
            <p class="mt-1 text-sm text-red-600">{errors.email}</p>
          {/if}
        </div>
      </div>

      <!-- Password Field -->
      <div>
        <div class="flex items-center justify-between">
          <label for="password" class="block text-sm font-medium leading-6 text-gray-900">
            Password
          </label>
          <a href="/forgot-password" class="text-sm font-semibold text-blue-600 hover:text-blue-500">
            Forgot password?
          </a>
        </div>
        <div class="mt-2">
          <input
            id="password"
            type="password"
            value={password}
            on:change={handlePasswordChange}
            on:input={handlePasswordChange}
            required
            class="block w-full rounded-md border-0 px-3 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 {errors.password ? 'ring-red-500 focus:ring-red-500' : ''}"
            placeholder="••••••••"
          />
          {#if errors.password}
            <p class="mt-1 text-sm text-red-600">{errors.password}</p>
          {/if}
        </div>
      </div>

      <!-- Remember Me -->
      <div class="flex items-center">
        <input
          id="remember-me"
          type="checkbox"
          bind:checked={rememberMe}
          class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
        />
        <label for="remember-me" class="ml-3 block text-sm leading-6 text-gray-700">
          Remember me
        </label>
      </div>

      <!-- Submit Button -->
      <button
        type="submit"
        disabled={isLoading}
        class="flex w-full justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {#if isLoading}
          <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span class="ml-2">Signing in...</span>
        {:else}
          Sign in
        {/if}
      </button>
    </form>

    <!-- Divider -->
    <div class="relative">
      <div class="absolute inset-0 flex items-center">
        <div class="w-full border-t border-gray-300"></div>
      </div>
      <div class="relative flex justify-center text-sm">
        <span class="bg-gray-50 px-2 text-gray-500">Don't have an account?</span>
      </div>
    </div>

    <!-- Sign Up Link -->
    <a
      href="/signup"
      class="flex w-full justify-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-semibold leading-6 text-gray-900 shadow-sm hover:bg-gray-50"
    >
      Create account
    </a>
  </div>
</div>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
  }
</style>
