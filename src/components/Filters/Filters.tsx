import { useState } from "react";
// @ts-ignore css bundle import
import s from "./Filters.module.css";

type FiltersProps = {
	onSearchChanged: (newSearch: string) => void;
};

export function Filters({ onSearchChanged }: FiltersProps) {
	const [search, _setSearch] = useState("");

	const setSearch = (newSearch: string) => {
		_setSearch(newSearch);
		onSearchChanged(newSearch);
	};

	return (
		<>
			<label className={s.search}>
				<>Search: </>
				<input
					onChange={({ target: { value } }) => {
						setSearch(value);
					}}
					value={search}
				/>
			</label>
		</>
	);
}
