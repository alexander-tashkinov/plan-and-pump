//createAccountFormView.jsx
//Pure view for creating a new account

export function CreateAccountFormView({
  displayName = "",
  email = "",
  password = "",
  onDisplayNameChange,
  onEmailChange,
  onPasswordChange,
  onSubmit,
  onCancel,
  isLoading = false,
  error,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onSubmit && onSubmit({ displayName, email, password });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-sm">
      <div>
        <label
          className="block text-sm font-medium mb-1"
          htmlFor="signup-displayName"
        >
          Name
        </label>
        <input
          id="signup-displayName"
          type="text"
          value={displayName}
          onChange={(e) => onDisplayNameChange && onDisplayNameChange(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          disabled={isLoading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="signup-email">
          Email
        </label>
        <input
          id="signup-email"
          type="email"
          value={email}
          onChange={(e) => onEmailChange && onEmailChange(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          required
          disabled={isLoading}
        />
      </div>

      <div>
        <label
          className="block text-sm font-medium mb-1"
          htmlFor="signup-password"
        >
          Password
        </label>
        <input
          id="signup-password"
          type="password"
          value={password}
          onChange={(e) => onPasswordChange && onPasswordChange(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          required
          disabled={isLoading}
        />
      </div>

      {error ? <div className="text-red-600 text-sm">{error}</div> : null}

      <div className="flex items-center gap-2">
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
          disabled={isLoading}
        >
          {isLoading ? "Creating..." : "Create account"}
        </button>
        {onCancel ? (
          <button
            type="button"
            className="border px-4 py-2 rounded"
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
