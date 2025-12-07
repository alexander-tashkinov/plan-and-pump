// welcomeView.jsx
// The first view that the user sees
// Buttons for logging in or creating an account

export function WelcomeView(props) {
	return (
		<div className="min-h-screen bg-gradient-to-br from-neutral-900 to-neutral-800 flex items-center justify-center">
			<div className="text-center">
				<h1 className="text-5xl font-bold text-white mb-2">
					Plan <span className="text-yellow-400">&</span> Pump
				</h1>

				<p className="text-xs text-gray-300 mb-10 tracking-wide">
					Your tool for planning effective workouts
				</p>

				<div className="mb-4">
					<a
						href="#"
						className="inline-block px-16 py-3 text-lg font-semibold text-white bg-yellow-500 rounded-sm shadow-md hover:bg-yellow-400 transition"
					>
						Join now
					</a>
				</div>

				<div>
					<a href="#" className="text-xs text-gray-200 hover:underline">
						Log in
					</a>
				</div>
			</div>
		</div>
	);
}
