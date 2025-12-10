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

  return (
    <div className="w-full flex justify-center px-6">
      <form onSubmit={handleSubmit} className="w-full max-w-[108rem] space-y-2 px-10 py-6">
        {/* Title */}
        <h2 className="text-center text-2xl font-semibold mb-2 text-white">Log in</h2>

        {/* Fields */}
        <div className="space-y-3 max-w-[40.3rem] mx-auto">
          {/* Email */}
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center text-black font-semibold text-sm pr-3 border-r border-black/40">
              Email
            </span>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => onEmailChange && onEmailChange(e.target.value)}
              className="
                w-full 
                bg-[#646464] text-black 
                rounded 
                border border-black/60 
                px-3 py-3 
                pl-19
                focus:outline-none
              "
              required
              disabled={isLoading}
            />
          </div>

          {/* Password */}
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center text-black font-semibold text-sm pr-3 border-r border-black/40">
              Password
            </span>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) =>
                onPasswordChange && onPasswordChange(e.target.value)
              }
              className="
                w-full 
                bg-[#646464] text-black 
                rounded 
                border border-black/60 
                px-3 py-3 
                pl-25
                focus:outline-none
              "
              required
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Error */}
        {error ? <div className="text-red-600 text-sm text-center max-w-[40.3rem] mx-auto">{error}</div> : null}

        {/* Buttons */}
        <div className="space-y-2 pt-1 max-w-[40.3rem] mx-auto">
          <button
            type="submit"
            className="
              w-full 
              bg-yellow-500 text-black 
              px-4 py-3 
              rounded 
              font-semibold 
              hover:bg-yellow-400 
              transition 
              disabled:opacity-50
            "
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Log in"}
          </button>

          {onCancel ? (
            <button
              type="button"
              className="
                w-full 
                bg-[#111111] 
                text-white 
                px-4 py-3 
                rounded 
                border border-white/40
                hover:bg-[#181818] 
                transition 
                disabled:opacity-50
              "
              onClick={onCancel}
              disabled={isLoading}
            >
              Go back
            </button>
          ) : null}
        </div>
      </form>
    </div>
  );
}
