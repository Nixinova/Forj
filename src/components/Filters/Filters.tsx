// @ts-ignore css bundle import
import s from "./Filters.module.css";
import { VersionsInfo } from "../../data/versions";
import { tuToDateRange } from "../../utils/tuToDateRange";

type FiltersProps = {
	onSearchChanged: (newSearch: string) => void;
	onVersionChanged: (newDateRange: { min: Date; max: Date } | null) => void;
};

export function Filters({ onSearchChanged, onVersionChanged }: FiltersProps) {
	return (
		<>
			<label className={s.label}>
				<>Search: </>
				<input
					onChange={({ target: { value } }) => {
						onSearchChanged(value);
					}}
				/>
			</label>
			<label className={s.label}>
				<>Reported version: </>
				<select
					onChange={({ target: { value } }) => {
						if (!value) {
							onVersionChanged(null);
							return;
						}
						const dateRange = tuToDateRange(value);
						onVersionChanged(dateRange);
					}}
				>
					<option></option>
					{VersionsInfo.map((x) => (
						<option key={x.version}>{x.name}</option>
					))}
				</select>
			</label>
		</>
	);
}
