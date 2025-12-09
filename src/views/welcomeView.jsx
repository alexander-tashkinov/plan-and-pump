// welcomeView.jsx
// The first view that the user sees
// Buttons for logging in or creating an account

export function WelcomeView({ onJoinNow, onLogin }) {
	return (
		<div className="min-h-screen flex items-center justify-center">
			<div className="text-center">
				<h1 className="text-5xl font-bold text-white mb-2">
					Plan <span className="text-yellow-400">&</span> Pump
				</h1>

				<p className="text-xs text-gray-300 mb-10 tracking-wide">
					Your tool for planning effective workouts
				</p>

				<div className="mb-4">
					<button
						type="button"
						className="inline-block px-16 py-3 text-lg font-semibold text-white bg-yellow-500 rounded-sm shadow-md hover:bg-yellow-400 transition"
						onClick={onJoinNow}
					>
						Join now
					</button>
				</div>

				<div>
					<button
						type="button"
						className="text-xs text-gray-200 hover:underline"
						onClick={onLogin}
					>
						Log in
					</button>
				</div>
			</div>
		</div>
	);
}
