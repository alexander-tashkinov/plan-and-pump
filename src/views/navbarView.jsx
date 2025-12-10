export function NavbarView({ user, onSignOut, currentPath = "/" }) {
  const displayName = user?.displayName || user?.email || "Login";

  function linkClass(path) {
    const isActive = currentPath === path;
    return `hover:text-yellow-400 transition ${isActive ? "text-yellow-400 font-semibold" : ""}`;
  }

  return (
    <nav className="w-full px-6 py-3 text-white flex items-center">
      {/* Left container: logo */}
      <div className="flex-1 flex items-center">
        <div className="text-yellow-400 text-3xl font-bold">
          &
        </div>
      </div>

      {/* Center container: navigation (always centered) */}
      <div className="flex-none flex space-x-6 text-sm justify-center">
        <a href="/" className={linkClass("/")}>Home</a>
        <a href="/explore" className={linkClass("/explore")}>Browse</a>

        {user ? (
          <>
            <a href="/plans" className={linkClass("/plans")}>Plans</a>
            <a href="/edit" className={linkClass("/edit")}>Current Workout</a>
          </>
        ) : null}
      </div>

      {/* Right container: user info */}
      <div className="flex-1 flex items-center justify-end gap-3 text-sm">
        <a
          href={user ? "/profile" : "/login"}
          className={linkClass("/profile")}
        >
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
