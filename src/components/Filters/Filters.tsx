// @ts-ignore css bundle import
import s from "./Filters.module.css";
import { VersionsInfo } from "../../data/versions";
import { tuToDateRange } from "../../utils/tuToDateRange";
import { useEffect, useMemo, useState } from "react";
import type { Bug } from "../../types/Bug";
import { isBugTriaged } from "../../utils/isBugTriaged";
import bugs from "../../data/bugs.json" with { type: "json" };

type FiltersProps = {
	setFilteredBugs: (bugs: Bug[]) => void;
};

type Status = "triaged" | "stale" | "pending" | null;
type Sort = { type: "created" | "comments" | "votes"; dir: "asc" | "desc" };

export function Filters({ setFilteredBugs }: FiltersProps) {
	const hashParams = useMemo(() => new URLSearchParams(location.hash.slice(1)), [location.hash]);
	const getHashParam = (key: string) => decodeURIComponent(hashParams.get(key) ?? "") || null;
	const queryFilters = {
		version: getHashParam("version"),
		status: getHashParam("status"),
	};
	const setHashParam = (key: keyof typeof queryFilters, value: string | null) => {
		value ? hashParams.set(key, value) : hashParams.delete(key);
	};

	const [search, setSearch] = useState<string | null>(null);
	const [dateRange, setDateRange] = useState<{ min: Date; max: Date | null } | null>(queryFilters.version ? tuToDateRange(queryFilters.version) : null);
	const [status, setStatus] = useState<Status>(queryFilters.status as Status);
	const [sort, setSort] = useState<Sort>({ type: "created", dir: "desc" });

	useEffect(() => {
		const sortFn = (a: Bug, b: Bug) => {
			const dir = sort.dir === "asc" ? 1 : -1;
			switch (sort.type) {
				case "created":
					return a.dateTime.localeCompare(b.dateTime) * dir;
				case "comments":
					return ((a.replies?.length ?? 0) - (b.replies?.length ?? 0)) * dir;
				case "votes":
					const getCount = (bug: Bug) => bug.reactions?.reduce((acc, cur) => (acc += cur.count), 0) ?? 0;
					return (getCount(a) - getCount(b)) * dir;
			}
		};
		const oneDay = 24 * 60 * 60 * 1000;
		const inclusionFilter = (bug: Bug) => {
			const matchesSearch = !search || JSON.stringify(Object.values(bug)).toLocaleLowerCase().includes(search.toLocaleLowerCase());
			const matchesDateRange = !dateRange || (new Date(bug.dateTime) >= dateRange.min && (!dateRange.max || new Date(bug.dateTime) <= dateRange.max));
			const matchesStatus = (() => {
				const isTriaged = isBugTriaged(bug);
				const createdWithinLastMonth = new Date(bug.dateTime) >= new Date(Date.now() - 30 * oneDay);
				switch (status) {
					case "triaged":
						return isTriaged;
					case "pending":
						return !isTriaged && createdWithinLastMonth;
					case "stale":
						return !isTriaged && !createdWithinLastMonth;
					default:
						return true;
				}
			})();
			return matchesSearch && matchesDateRange && matchesStatus;
		};
		const newBugs = bugs.filter(inclusionFilter).sort(sortFn);
		setFilteredBugs(newBugs);
	}, [bugs, sort, search, dateRange, status]);

	return (
		<>
			<label className={s.label}>
				<>Search: </>
				<input onChange={({ target: { value } }) => setSearch(!value ? null : value)} />
			</label>
			<label className={s.label}>
				<>Reported version: </>
				<select
					onChange={({ target: { value } }) => {
						setDateRange(!value ? null : tuToDateRange(value));
						setHashParam("version", value);
						location.hash = "#" + hashParams.toString();
					}}
					defaultValue={queryFilters.version ?? ""}
				>
					<option></option>
					{VersionsInfo.map((x) => (
						<option key={x.version}>{x.name}</option>
					))}
				</select>
			</label>
			<label className={s.label}>
				<>Status: </>
				<select
					onChange={({ target: { value } }) => {
						const newStatus = !value ? null : (value as Status);
						setStatus(newStatus);
						setHashParam("status", newStatus);
						location.hash = "#" + hashParams.toString();
					}}
					defaultValue={queryFilters.status ?? ""}
				>
					<option></option>
					<option value="pending">Pending</option>
					<option value="triaged">Triaged</option>
					<option value="stale">Stale</option>
				</select>
			</label>
			<label className={s.label}>
				<>Sort: </>
				<select
					onChange={({ target: { value } }) => {
						const [type, dir] = value.split("-");
						setSort({ type, dir } as typeof sort);
					}}
				>
					<option value="created-desc">Created &darr;</option>
					<option value="created-asc">Created &uarr;</option>
					<option value="votes-desc">Votes &darr;</option>
					<option value="votes-asc">Votes &uarr;</option>
					<option value="comments-desc">Comments &darr;</option>
					<option value="comments-asc">Comments &uarr;</option>
				</select>
			</label>
		</>
	);
}
