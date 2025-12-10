export function NavbarView({ user, onSignOut }) {
  const displayName = user?.displayName || user?.email || "Login";

  return (
    <nav className="w-full px-6 py-3 text-white flex items-center justify-between">
      
      {/* Left logo symbol */}
      <div className="text-yellow-400 text-3xl font-bold">
        &
      </div>

      {/* Center navigation */}
      <div className="flex space-x-6 text-sm">
        <a href="/" className="hover:text-yellow-400 transition">Home</a>
        <a href="/explore" className="hover:text-yellow-400 transition">Browse</a>

        {user ? (
          <>
            <a href="/plans" className="hover:text-yellow-400 transition">Plans</a>
            <a href="/edit" className="hover:text-yellow-400 transition">Current Workout</a>
          </>
        ) : null}
        
      </div>

      {/* Right username */}
      <div className="flex items-center gap-3 text-sm">
        <a href={user ? "/profile" : "/login"} className="text-white hover:text-yellow-400 transition">
          {displayName}
        </a>
        {user ? (
          <button
            type="button"
            onClick={onSignOut}
            className="border border-white/30 px-3 py-1 rounded hover:bg-white/10 transition"
          >
            Log out
          </button>
        ) : null}
      </div>
    </nav>
  );
}
