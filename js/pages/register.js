export async function renderRegister() {
  return `
    <div class="min-h-screen flex items-center justify-center bg-[#0f172a] px-6">
      <div class="w-full max-w-md">
        <div class="text-center mb-10">
          <div class="inline-flex items-center gap-3 mb-4">
            <div class="w-12 h-12 bg-primary-500 rounded-2xl flex items-center justify-center text-3xl">🏋️</div>
            <h1 class="text-4xl font-bold">ForgeFit</h1>
          </div>
          <h2 class="text-3xl font-semibold">Create Account</h2>
          <p class="text-zinc-400 mt-2">Join the strongest community</p>
        </div>

        <div class="bg-card rounded-3xl p-8 shadow-2xl animate-scale-in">
          <form id="register-form" class="space-y-6">
            <div>
              <label class="block text-sm text-zinc-400 mb-2">Full Name</label>
              <input id="reg-name" type="text" required
                     class="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary-500 transition-all"
                     placeholder="Ahmed Ali">
            </div>

            <div>
              <label class="block text-sm text-zinc-400 mb-2">Email Address</label>
              <input id="reg-email" type="email" required
                     class="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary-500 transition-all"
                     placeholder="you@example.com">
            </div>

            <div>
              <label class="block text-sm text-zinc-400 mb-2">Password</label>
              <input id="reg-password" type="password" required minlength="6"
                     class="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary-500 transition-all"
                     placeholder="At least 6 characters">
            </div>

            <button type="submit"
                    class="w-full bg-primary-500 hover:bg-primary-600 transition-all py-4 rounded-2xl font-semibold text-lg">
              Create Account
            </button>
          </form>

          <div class="text-center mt-8">
            <p class="text-zinc-400">
              Already have an account? 
              <a href="#login" class="text-primary-500 hover:underline">Sign in</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `;
}