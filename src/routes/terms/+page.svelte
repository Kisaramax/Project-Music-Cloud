<script>
  import { goto } from '$app/navigation';
</script>

<div class="min-h-screen bg-gray-50">
  <!-- Navigation -->
  <nav class="bg-white shadow-sm">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 justify-between">
        <div class="flex items-center">
          <button
            on:click={() => goto(-1)}
            class="text-gray-600 hover:text-gray-900"
          >
            ← Back
          </button>
        </div>
      </div>
    </div>
  </nav>

  <!-- Content -->
  <div class="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
    <h1 class="text-4xl font-bold tracking-tight text-gray-900">Terms and Conditions</h1>

    <div class="mt-8 space-y-6 text-gray-700">
      <section>
        <h2 class="text-2xl font-semibold text-gray-900 mb-3">1. Acceptance of Terms</h2>
        <p>
          By accessing and using Project Music Cloud, you accept and agree to be bound by the
          terms and provision of this agreement. If you do not agree to abide by the above, please
          do not use this service.
        </p>
      </section>

      <section>
        <h2 class="text-2xl font-semibold text-gray-900 mb-3">2. User Accounts</h2>
        <p>
          When you create an account with us, you must provide information that is accurate,
          complete, and current at all times. Incomplete or inaccurate information may result in
          the immediate termination of your account on our site.
        </p>
        <p class="mt-2">
          You are responsible for safeguarding the password that you use to access the Service
          and for all activities that occur under your account. You agree not to disclose your
          password to any third party. You must notify us immediately of any unauthorized uses of
          your account.
        </p>
      </section>

      <section>
        <h2 class="text-2xl font-semibold text-gray-900 mb-3">3. User Responsibilities</h2>
        <p>
          As a user of Project Music Cloud, you agree that you will not:
        </p>
        <ul class="mt-3 list-disc list-inside space-y-1">
          <li>Violate any laws or regulations</li>
          <li>Infringe upon the rights of others</li>
          <li>Engage in any conduct that restricts others' use and enjoyment of the service</li>
          <li>Use automated systems to access the service without permission</li>
          <li>Upload viruses or malicious code</li>
          <li>Collect or track personal information of others</li>
          <li>Spam or send unsolicited messages</li>
        </ul>
      </section>

      <section>
        <h2 class="text-2xl font-semibold text-gray-900 mb-3">4. Intellectual Property Rights</h2>
        <p>
          The Service and its entire contents, features, and functionality (including but not
          limited to all information, software, text, displays, images, video, and audio) are
          owned by Project Music Cloud, its licensors, or other providers of such material and are
          protected by United States and international copyright, trademark, and other
          intellectual property laws.
        </p>
      </section>

      <section>
        <h2 class="text-2xl font-semibold text-gray-900 mb-3">5. Limitation of Liability</h2>
        <p>
          In no event shall Project Music Cloud, nor its directors, employees, or agents, be liable
          to you for any damages, including lost profits, lost revenues, lost savings, or other
          incidental, consequential, or special damages arising out of or related to this agreement
          or the use of the service, even if we have been advised of the possibility of such damages.
        </p>
      </section>

      <section>
        <h2 class="text-2xl font-semibold text-gray-900 mb-3">6. Termination</h2>
        <p>
          We may terminate or suspend your account and right to use the Service immediately, without
          prior notice or liability, for any reason whatsoever, including if you breach the Terms.
        </p>
      </section>

      <section>
        <h2 class="text-2xl font-semibold text-gray-900 mb-3">7. Modifications to Terms</h2>
        <p>
          We reserve the right to modify these terms at any time. We will notify users of any changes
          by updating the "Last Modified" date of these Terms and Conditions. Continued use of the
          Service following the posting of revised Terms means that you accept and agree to the
          changes.
        </p>
      </section>

      <section>
        <h2 class="text-2xl font-semibold text-gray-900 mb-3">8. Governing Law</h2>
        <p>
          These Terms and Conditions are governed by and construed in accordance with the laws of
          the jurisdiction where Project Music Cloud is located, and you irrevocably submit to the
          exclusive jurisdiction of the courts in that location.
        </p>
      </section>

      <section>
        <h2 class="text-2xl font-semibold text-gray-900 mb-3">9. Contact Us</h2>
        <p>
          If you have any questions about these Terms and Conditions, please contact us at:
          <br />
          Email: support@projectmusiccloud.com
        </p>
      </section>

      <div class="border-t border-gray-300 pt-6 mt-8">
        <p class="text-sm text-gray-600">
          Last Modified: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </div>

    <!-- Back Button -->
    <div class="mt-12">
      <button
        on:click={() => goto('/signup')}
        class="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        Back to Sign Up
      </button>
    </div>
  </div>
</div>
