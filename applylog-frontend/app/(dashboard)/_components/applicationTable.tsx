"use client";

import { useState, useEffect, SubmitEvent } from "react";
import Link from "next/link";
import { BuildingComplex, ArrowRight, Ellipsis, Search } from "lucide-react";

const STATUS_INDEX: Record<number, React.ReactNode> = {
	0: (
		<p className="w-fit bg-[#fbae3c]/25 text-[#fbae3c] border border-[#fbae3c]/40 rounded-xl py-1.5 px-4 text-xs font-semibold">
			Applied
		</p>
	),
	1: (
		<p className="w-fit bg-[#42a5f5]/25 text-[#42a5f5] border border-[#42a5f5]/40 rounded-xl py-1.5 px-4 text-xs font-semibold">
			In Progress
		</p>
	),
	2: (
		<p className="w-fit bg-[#35b779]/25 text-[#35b779] border border-[#35b779]/40 rounded-xl py-1.5 px-4 text-xs font-semibold">
			Interview
		</p>
	),
	3: (
		<p className="w-fit bg-[#bae721]/25 text-[#bae721] border border-[#bae721]/40 rounded-xl py-1.5 px-4 text-xs font-semibold">
			Accepted
		</p>
	),
	4: (
		<p className="w-fit bg-[#ef5350]/25 text-[#ef5350] border border-[#ef5350]/40 rounded-xl py-1.5 px-4 text-xs font-semibold">
			Rejected
		</p>
	),
};

export default function ApplicationTable() {
	const [statusApplication, setStatusApplication] = useState<string>("");
	const [search, setSearch] = useState<string>("");
	const [searchFocus, setSearchFocus] = useState<boolean>(false);

	const availableStatus: string[] = [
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

	useEffect(() => {
		if (search !== "" && searchFocus !== false) {
			const timer = setTimeout(() => {
				alert("Search: " + search);
			}, 3000); // 3 second
			return () => clearTimeout(timer);
		}
	}, [search, searchFocus]);

	//* handle search submit
	const handleSearchSubmit = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();

		const formData = new FormData(e.currentTarget);
		alert("Search: " + formData.get("search"));
	};
	return (
		<section className="w-full h-full">
			<div className="flex gap-3 items-center mb-5 pt-5 border-t border-t-(--custom-border-glass)">
				<form onSubmit={handleSearchSubmit} className="relative">
					<Search size={20} className="absolute z-10 top-2.5 left-3" />
					<input
						name="search"
						type="text"
						value={search}
						onChange={(e) => setSearch(e.currentTarget.value)}
						onFocus={() => setSearchFocus(!searchFocus)}
						placeholder="Search application..."
						className="border border-(--custom-border-glass) bg-(--custom-surface) rounded-xl py-1.5 ps-10 pe-3 w-56"
					/>
				</form>
				<select
					name="statusApplication"
					id="statusApplication"
					value={statusApplication}
					onChange={handleStatusApplicationOption}
					className="px-3 py-2 rounded-lg border border-(--custom-border-glass) text-sm"
				>
					<option value="default" className="bg-(--custom-border)">
						Status
					</option>
					{availableStatus.map((stats, i) => (
						<option key={i} value={stats} className="bg-(--custom-border)">
							{stats}
						</option>
					))}
				</select>
			</div>
			<table className="w-full h-full table-auto border-collapse">
				<thead className="bg-(--custom-border-glass)/60">
					<tr>
						<th
							colSpan={2}
							className="rounded-tl-xl py-1.5 ps-5 text-sm font-medium text-start"
						>
							Company
						</th>
						<th className="py-1.5 text-sm font-medium text-start">Position</th>
						<th className="py-1.5 text-sm font-medium text-start">
							Employment Type
						</th>
						<th className="py-1.5 text-sm font-medium text-start">Job URL</th>
						<th className="py-1.5 text-sm font-medium text-start">Salary</th>
						<th className="py-1.5 text-sm font-medium text-start">
							CV / Resume
						</th>
						<th className="py-1.5 text-sm font-medium text-start">
							Applied At
						</th>
						<th className="py-1.5 text-sm font-medium text-start">Deadline</th>
						<th
							colSpan={2}
							className="rounded-tr-xl text-sm font-medium text-start"
						>
							Status
						</th>
					</tr>
				</thead>
				<tbody>
					{Array.from({ length: 6 }, (_, index) => (
						<tr
							key={index}
							className="border-b border-b-(--custom-border-glass) hover:bg-(--custom-border-glass)/40"
						>
							<td className="w-13 whitespace-nowrap">
								{/* <Image
									src="/assets/img/logo/GoogleG.png"
									width={52}
									height={52}
									alt="Google Logo"
									className="rounded-full"
								/> */}
								<BuildingComplex size={52} className="p-2.5" />
							</td>
							<td>Google</td>
							<td>Frontend Developer</td>
							<td>Full Time</td>
							<td>
								<a
									href="https://example.com/"
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center gap-2 underline underline-offset-4 hover:underline-offset-8 py-2"
								>
									Go To Page
									<ArrowRight size={20} />
								</a>
							</td>
							<td>Rp5.000.000 - Rp6.500.000</td>
							<td>
								<Link
									href="/cv"
									target="_blank"
									rel="noopener noreferrer"
									className="text-center underline underline-offset-4 hover:underline-offset-8 py-2"
								>
									CV
								</Link>
								<span className="mx-2">|</span>
								<Link
									href="/resume"
									target="_blank"
									rel="noopener noreferrer"
									className="text-center underline underline-offset-4 hover:underline-offset-8 py-2"
								>
									Resume
								</Link>
							</td>
							<td>Nov 14, 2026</td>
							<td>Dec 16, 2026</td>
							<td>{index === 5 ? STATUS_INDEX[0] : STATUS_INDEX[index]}</td>
							<td className="text-end">
								<button className="flex gap-2 py-1 px-2 bg-(--custom-border)/20 border border-(--custom-border-glass) rounded-lg cursor-pointer">
									<Ellipsis size={20} />
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</section>
	);
}
