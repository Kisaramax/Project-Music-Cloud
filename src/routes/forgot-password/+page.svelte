<script>
  import { validateEmail, sanitizeInput } from '$lib/utils/validation';

  let email = '';
  let errors = {};
  let loading = false;
  let successMessage = '';

  async function handleSubmit(e) {
    e.preventDefault();
    errors = {};
    successMessage = '';

    const cleanEmail = sanitizeInput(email);

    if (!cleanEmail) {
      errors.email = 'Email is required';
      return;
    }

    if (!validateEmail(cleanEmail)) {
      errors.email = 'Invalid email format';
      return;
    }

    loading = true;

    try {
      // TODO: Implement actual password reset flow
      // For now, just show a success message
      successMessage = `Password reset link has been sent to ${cleanEmail}`;
      email = '';
    } catch (error) {
      errors.submit = error.message;
    } finally {
      loading = false;
    }
  }

  function handleEmailChange(e) {
    email = e.target.value;
    if (errors.email) {
      errors.email = '';
    }
  }
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
  <div class="w-full max-w-md space-y-8">
    <!-- Header -->
    <div class="text-center">
      <h2 class="mt-6 text-3xl font-bold tracking-tight text-gray-900">
        Reset your password
      </h2>
      <p class="mt-2 text-sm text-gray-600">
        Enter your email address and we'll send you a link to reset your password.
      </p>
    </div>

    <!-- Success Message -->
    {#if successMessage}
      <div class="rounded-md bg-green-50 p-4">
        <div class="flex">
          <div class="flex-shrink-0">
            <svg class="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd" />
            </svg>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-green-800">{successMessage}</p>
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

      <!-- Submit Button -->
      <button
        type="submit"
        disabled={loading}
        class="flex w-full justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {#if loading}
          <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span class="ml-2">Sending...</span>
        {:else}
          Send reset link
        {/if}
      </button>
    </form>

    <!-- Back to Login Link -->
    <div class="text-center">
      <a href="/login" class="text-sm font-semibold text-blue-600 hover:text-blue-500">
        Back to sign in
      </a>
    </div>
  </div>
</div>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
  }
</style>
