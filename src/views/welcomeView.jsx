//welcomeView.jsx
//The first view that the user sees
//Buttons for logging in or creating an account

export function WelcomeView(props) { 	return (
		<div className="text-center font-boldye">
			<h1 className="text-5xl">Plan & Pump</h1>
			<p className="text-xl">Your tool for planning effective workouts</p>
			<div>
				<a className="text-lg bg-red-500" href="#">Join now</a>
			</div>
			<div>
				<a className="text-lg" href="#">Log in</a>
			</div>
			<p className="text-lg">Description</p>
		</div>
	);
}
