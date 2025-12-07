//welcomeView.jsx
//The first view that the user sees
//Buttons for logging in or creating an account

export function HomeView(props) { 	
	return (
		<div className="min-h-screen bg-gradient-to-br from-neutral-900 to-neutral-800 flex items-center justify-center">
			<div className="text-center">
				<h1 className="text-5xl font-bold text-white mb-2">
					Plan <span className="text-yellow-400">&</span> Pump
				</h1>

				<p className="text-xs text-gray-300 mb-10 tracking-wide">
					Your tool for planning effective workouts
				</p>

			</div>
		</div>
	);
}
