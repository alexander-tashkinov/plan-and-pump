//loginFormView.jsx
//Pure view for logging in to an existing account

export function LoginFormView({
  email = "",
  password = "",
  onEmailChange,
  onPasswordChange,
  onSubmit,
  onCancel,
  isLoading = false,
  error,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onSubmit && onSubmit({ email, password });
  }

  function handleEmailChange(event) {
    onEmailChange && onEmailChange(event.target.value);
  }

  function handlePasswordChange(event) {
    onPasswordChange && onPasswordChange(event.target.value);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-sm">
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="login-email">
          Email
        </label>
        <input
          id="login-email"
          type="email"
          value={email}
          onChange={handleEmailChange}
          className="w-full border px-3 py-2 rounded"
          required
          disabled={isLoading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="login-password">
          Password
        </label>
        <input
          id="login-password"
          type="password"
          value={password}
          onChange={handlePasswordChange}
          className="w-full border px-3 py-2 rounded"
          required
          disabled={isLoading}
        />
      </div>

      {error ? <div className="text-red-600 text-sm">{error}</div> : null}

      <div className="flex items-center gap-2">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
          disabled={isLoading}
        >
          {isLoading ? "Logging in..." : "Log in"}
        </button>
        {onCancel ? (
          <button
            type="button"
            className="border px-4 py-2 rounded" weat
            onClick={onCancel}
            disabled={isLoading}
          >
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}
