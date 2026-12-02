import { Route, Routes } from "react-router";
import { BugsList } from "./components/BugsList/BugsList";

export function App() {
	return (
		<Routes>
			<Route path="/" element={<BugsList />} />
			<Route path="/:id" element={<BugsList />} />
		</Routes>
	);
}
