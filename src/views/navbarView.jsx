import { use } from "react";

export function NavbarView({isLoggedIn, username}) {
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
        <a href="/plans" className="hover:text-yellow-400 transition">Plans</a>
        <a href="/edit" className="hover:text-yellow-400 transition">Current Workout</a>
      </div>

      {/* Right username */}
      <a href={isLoggedIn ? "/profile" : "/login"} className="text-sm text-white">
        {isLoggedIn ? username : "Login"}
      </a>
    </nav>
  );
}
