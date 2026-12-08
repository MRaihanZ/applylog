"use client";

import { useState } from "react";
import { Search, CalendarDays, CalendarClock } from "lucide-react";

export default function SearchFilter() {
	const [statusApplication, setStatusApplication] = useState<string>(
		"Choose Status Application",
	);
	const availableStatus: string[] = [
		"Choose Status Application",
		"Applied",
		"In Progress",
		"Interview",
		"Accepted",
		"Rejected",
	];

	const handleStatusApplicationOption = (
		e: React.ChangeEvent<HTMLSelectElement>,
	) => {
		setStatusApplication(e.target.value);
	};
	return (
		<div className="absolute top-11 p-2 pb-3 flex flex-col gap-3 border border-(--custom-border-glass) bg-(--custom-surface) rounded-xl">
			<div className="relative">
				<Search size={20} className="absolute z-10 top-9 left-3" />
				<div className="flex flex-col">
					<label htmlFor="searchCompany" className="ms-2 mb-1">
						Search Company
					</label>
					<input
						id="searchCompany"
						name="searchCompany"
						type="text"
						// value={search}
						// onChange={(e) => setSearch(e.currentTarget.value)}
						// onFocus={() => setSearchFocus(!searchFocus)}
						placeholder="Search company..."
						className="w-75.5 py-1.5 ps-10 pe-3 border border-(--custom-border-glass) bg-(--custom-surface) rounded-xl"
					/>
				</div>
			</div>
			<div className="w-75.5 flex flex-col">
				<label htmlFor="statusApplication" className="ms-2 mb-1">
					Status
				</label>
				<select
					name="statusApplication"
					id="statusApplication"
					value={statusApplication}
					onChange={handleStatusApplicationOption}
					className="w-full px-3 py-1.5 rounded-lg border border-(--custom-border-glass)"
				>
					{availableStatus.map((stats, i) => (
						<option key={i} value={stats} className="bg-(--custom-border)">
							{stats}
						</option>
					))}
				</select>
			</div>
			<div className="flex justify-between items-center w-full">
				<div className="relative">
					<CalendarDays
						size={20}
						className="absolute z-10 top-9 left-3 pointer-events-none"
					/>
					<div className="flex flex-col">
						<label htmlFor="apply" className="ms-2 mb-1">
							Applied At
						</label>
						<input
							id="apply"
							name="apply"
							type="date"
							// value={search}
							// onChange={(e) => setSearch(e.currentTarget.value)}
							// onFocus={() => setSearchFocus(!searchFocus)}
							placeholder="Search application..."
							className="w-34.5 border border-(--custom-border-glass) bg-(--custom-surface) rounded-xl py-1.5 ps-9 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:left-3 [&::-webkit-calendar-picker-indicator]:cursor-pointer"
						/>
					</div>
				</div>
				<span className="w-4 mt-7 border border-amber-50"></span>
				<div className="relative">
					<CalendarClock
						size={20}
						className="absolute z-10 top-9 left-3 pointer-events-none"
					/>
					<div className="flex flex-col">
						<label htmlFor="deadline" className="ms-2 mb-1">
							Deadline At
						</label>
						<input
							id="deadline"
							name="deadline"
							type="date"
							// value={search}
							// onChange={(e) => setSearch(e.currentTarget.value)}
							// onFocus={() => setSearchFocus(!searchFocus)}
							placeholder="Search application..."
							className="w-34.5 border border-(--custom-border-glass) bg-(--custom-surface) rounded-xl py-1.5 ps-9 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:left-3 [&::-webkit-calendar-picker-indicator]:cursor-pointer"
						/>
					</div>
				</div>
			</div>
			<button
				type="button"
				className="w-full py-1.5 mt-1 rounded-xl bg-linear-to-r from-(--custom-yellow-gradient) hover:from-(--custom-yellow-gradient)/80 to-(--custom-orange-gradient) hover:to-(--custom-orange-gradient)/80 cursor-pointer"
			>
				Apply Filter
			</button>
		</div>
	);
}
