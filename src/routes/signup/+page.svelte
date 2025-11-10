<script>
  import { goto } from '$app/navigation';
  import { auth } from '$lib/auth/store';
  import { validateSignupForm, sanitizeInput, validatePasswordStrength } from '$lib/utils/validation';

  let email = '';
  let password = '';
  let confirmPassword = '';
  let termsAccepted = false;
  let errors = {};
  let submitError = '';
  let passwordStrengthFeedback = [];
  let showPasswordRequirements = false;

  $: isLoading = $auth.loading;

  function handlePasswordChange(e) {
    password = e.target.value;
    showPasswordRequirements = true;
    
    if (password) {
      const validation = validatePasswordStrength(password);
      passwordStrengthFeedback = validation.errors;
    } else {
      passwordStrengthFeedback = [];
    }
    
    if (errors.password) {
      errors.password = '';
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    errors = {};
    submitError = '';

    // Sanitize inputs
    const cleanEmail = sanitizeInput(email);
    const cleanPassword = sanitizeInput(password);
    const cleanConfirmPassword = sanitizeInput(confirmPassword);

    // Validate form
    const validation = validateSignupForm(cleanEmail, cleanPassword, cleanConfirmPassword, termsAccepted);
    if (!validation.isValid) {
      errors = validation.errors;
      return;
    }

    // Attempt signup
    const result = await $auth.signup(cleanEmail, cleanPassword);
    if (result.success) {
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

  function handleConfirmPasswordChange(e) {
    confirmPassword = e.target.value;
    if (errors.confirmPassword) {
      errors.confirmPassword = '';
    }
  }

  function getPasswordStrengthColor() {
    if (!password) return 'bg-gray-200';
    const validation = validatePasswordStrength(password);
    if (validation.isValid) return 'bg-green-500';
    const errorCount = validation.errors.length;
    if (errorCount > 2) return 'bg-red-500';
    if (errorCount > 1) return 'bg-yellow-500';
    return 'bg-orange-500';
  }
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
  <div class="w-full max-w-md space-y-8">
    <!-- Header -->
    <div class="text-center">
      <h2 class="mt-6 text-3xl font-bold tracking-tight text-gray-900">
        Create your account
      </h2>
      <p class="mt-2 text-sm text-gray-600">
        Or
        <a href="/login" class="font-medium text-blue-600 hover:text-blue-500">
          sign in to your account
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
        <label for="password" class="block text-sm font-medium leading-6 text-gray-900">
          Password
        </label>
        <div class="mt-2">
          <input
            id="password"
            type="password"
            value={password}
            on:change={handlePasswordChange}
            on:input={handlePasswordChange}
            on:focus={() => (showPasswordRequirements = true)}
            required
            class="block w-full rounded-md border-0 px-3 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 {errors.password ? 'ring-red-500 focus:ring-red-500' : ''}"
            placeholder="••••••••"
          />
          {#if errors.password}
            <p class="mt-1 text-sm text-red-600">{errors.password}</p>
          {/if}
        </div>

        <!-- Password Strength Indicator -->
        {#if password}
          <div class="mt-3 space-y-2">
            <div class="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <div class="h-full {getPasswordStrengthColor()} transition-colors duration-200" style="width: {Math.max(25, 100 - passwordStrengthFeedback.length * 25)}%"></div>
            </div>
            {#if passwordStrengthFeedback.length > 0}
              <ul class="text-xs text-red-600 space-y-1">
                {#each passwordStrengthFeedback as feedback}
                  <li>• {feedback}</li>
                {/each}
              </ul>
            {:else}
              <p class="text-xs text-green-600">✓ Password strength is good</p>
            {/if}
          </div>
        {/if}
      </div>

      <!-- Confirm Password Field -->
      <div>
        <label for="confirm-password" class="block text-sm font-medium leading-6 text-gray-900">
          Confirm password
        </label>
        <div class="mt-2">
          <input
            id="confirm-password"
            type="password"
            value={confirmPassword}
            on:change={handleConfirmPasswordChange}
            on:input={handleConfirmPasswordChange}
            required
            class="block w-full rounded-md border-0 px-3 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 {errors.confirmPassword ? 'ring-red-500 focus:ring-red-500' : ''}"
            placeholder="••••••••"
          />
          {#if errors.confirmPassword}
            <p class="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
          {/if}
          {#if password && confirmPassword && password === confirmPassword}
            <p class="mt-1 text-sm text-green-600">✓ Passwords match</p>
          {/if}
        </div>
      </div>

      <!-- Terms Checkbox -->
      <div class="flex items-start">
        <div class="flex items-center h-5">
          <input
            id="terms"
            type="checkbox"
            bind:checked={termsAccepted}
            class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
          />
        </div>
        <div class="ml-3 text-sm leading-6">
          <label for="terms" class="font-medium text-gray-900">
            I agree to the
            <a href="/terms" class="text-blue-600 hover:text-blue-500">
              terms and conditions
            </a>
          </label>
          {#if errors.terms}
            <p class="mt-1 text-sm text-red-600">{errors.terms}</p>
          {/if}
        </div>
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
          <span class="ml-2">Creating account...</span>
        {:else}
          Create account
        {/if}
      </button>
    </form>

    <!-- Divider -->
    <div class="relative">
      <div class="absolute inset-0 flex items-center">
        <div class="w-full border-t border-gray-300"></div>
      </div>
      <div class="relative flex justify-center text-sm">
        <span class="bg-gray-50 px-2 text-gray-500">Already have an account?</span>
      </div>
    </div>

    <!-- Sign In Link -->
    <a
      href="/login"
      class="flex w-full justify-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-semibold leading-6 text-gray-900 shadow-sm hover:bg-gray-50"
    >
      Sign in
    </a>
  </div>
</div>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
  }
</style>
