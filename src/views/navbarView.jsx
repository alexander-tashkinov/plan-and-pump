import { NavLink } from "react-router-dom";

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
        <NavLink to="/" >Home</NavLink>
        <NavLink to="/explore">Browse</NavLink>

        {user ? (
          <>
            <NavLink to="/plans">Plans</NavLink>
            <NavLink to="/edit">Current Workout</NavLink>
          </>
        ) : null}
      </div>

      {/* Right container: user info */}
      <div className="flex-1 flex items-center justify-end gap-3 text-sm">
        <NavLink to={user ? "/profile" : "/login"}
          className={linkClass("/profile")}
        >
          {displayName}
        </NavLink>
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
