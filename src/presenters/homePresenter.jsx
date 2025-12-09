import AuthPresenter from "./authPresenter.jsx";

// Thin wrapper to keep the old import path; delegates to AuthPresenter
export default function HomePresenter(props) {
  return <AuthPresenter {...props} />;
}
