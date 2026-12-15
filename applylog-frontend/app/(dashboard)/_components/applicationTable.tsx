"use client";

import { useState, useEffect, SubmitEvent } from "react";
import Link from "next/link";
import {
	BuildingComplex,
	ArrowLeft,
	ArrowRight,
	Ellipsis,
	Search,
} from "lucide-react";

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
					<Search
						size={18}
						className="pointer-events-none absolute z-10 top-1/2 -translate-y-1/2 left-3 text-(--custom-foreground-muted)"
					/>
					<input
						name="search"
						type="text"
						value={search}
						onChange={(e) => setSearch(e.currentTarget.value)}
						onFocus={() => setSearchFocus(!searchFocus)}
						placeholder="Search application..."
						className="border border-(--custom-border-glass) bg-(--custom-surface) rounded-xl py-2 ps-9 pe-3 w-56 text-sm text-(--custom-foreground) placeholder:text-(--custom-foreground-disabled) focus:border-(--custom-border-focus) focus:outline-none"
					/>
				</form>
				<select
					name="statusApplication"
					id="statusApplication"
					value={statusApplication}
					onChange={handleStatusApplicationOption}
					className="px-3 py-2 rounded-xl border border-(--custom-border-glass) bg-(--custom-surface) text-sm text-(--custom-foreground) cursor-pointer focus:border-(--custom-border-focus) focus:outline-none"
				>
					<option value="default" className="bg-(--custom-surface)">
						Status
					</option>
					{availableStatus.map((stats, i) => (
						<option key={i} value={stats} className="bg-(--custom-surface)">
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
							className="rounded-tl-xl py-2.5 ps-5 text-sm font-medium text-start"
						>
							Company
						</th>
						<th className="py-2.5 text-sm font-medium text-start">Position</th>
						<th className="py-2.5 text-sm font-medium text-start">
							Employment Type
						</th>
						<th className="py-2.5 text-sm font-medium text-start">Job URL</th>
						<th className="py-2.5 text-sm font-medium text-start">Salary</th>
						<th className="py-2.5 text-sm font-medium text-start">
							CV / Resume
						</th>
						<th className="py-2.5 text-sm font-medium text-start">
							Applied At
						</th>
						<th className="py-2.5 text-sm font-medium text-start">Deadline</th>
						<th className="py-2.5 text-sm font-medium text-start">Status</th>
						<th className="rounded-tr-xl py-2.5 pe-5 text-sm font-medium text-start">
							Action
						</th>
					</tr>
				</thead>
				<tbody>
					{Array.from({ length: 10 }, (_, index) => (
						<tr
							key={index}
							className="border-b border-b-(--custom-border-glass) hover:bg-(--custom-border-glass)/40 transition-colors"
						>
							<td className="w-14 whitespace-nowrap py-3 ps-3">
								{/* <Image
									src="/assets/img/logo/GoogleG.png"
									width={52}
									height={52}
									alt="Google Logo"
									className="rounded-full"
								/> */}
								<BuildingComplex size={44} className="p-2" />
							</td>
							<td className="py-3 text-sm font-medium text-(--custom-foreground)">
								Google
							</td>
							<td className="py-3 text-sm text-(--custom-foreground-secondary)">
								Frontend Developer
							</td>
							<td className="py-3 text-sm text-(--custom-foreground-secondary)">
								Full Time
							</td>
							<td className="py-3 text-sm text-(--custom-foreground-secondary)">
								<a
									href="https://example.com/"
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-(--custom-primary) transition-colors"
								>
									Go To Page
									<ArrowRight size={16} />
								</a>
							</td>
							<td className="py-3 text-sm text-(--custom-foreground-secondary)">
								Rp5.000.000 - Rp6.500.000
							</td>
							<td className="py-3 text-sm text-(--custom-foreground-secondary)">
								<Link
									href="/cv"
									target="_blank"
									rel="noopener noreferrer"
									className="underline underline-offset-4 hover:text-(--custom-primary) transition-colors"
								>
									CV
								</Link>
								<span className="mx-2 text-(--custom-foreground-muted)">|</span>
								<Link
									href="/resume"
									target="_blank"
									rel="noopener noreferrer"
									className="underline underline-offset-4 hover:text-(--custom-primary) transition-colors"
								>
									Resume
								</Link>
							</td>
							<td className="py-3 text-sm text-(--custom-foreground-secondary)">
								Nov 14, 2026
							</td>
							<td className="py-3 text-sm text-(--custom-foreground-secondary)">
								Dec 16, 2026
							</td>
							<td className="py-3">
								{index >= 5 ? STATUS_INDEX[index - 5] : STATUS_INDEX[index]}
							</td>
							<td className="py-3 pe-5 text-end">
								<button
									type="button"
									className="inline-flex gap-2 py-1 px-2 bg-(--custom-border)/20 border border-(--custom-border-glass) rounded-lg hover:bg-(--custom-surface-hover) cursor-pointer"
								>
									<Ellipsis size={20} />
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
			{/* Static Pagination */}
			<div className="flex items-center justify-between mt-7">
				<p className="text-xs text-(--custom-foreground-muted)">
					Showing 1-10 of 32 companies
				</p>
				<div className="flex items-center gap-2">
					<button
						type="button"
						aria-label="Previous page"
						className="flex h-8 w-8 items-center justify-center rounded-lg border border-(--custom-border-glass) text-(--custom-foreground) cursor-pointer"
					>
						<ArrowLeft size={15} />
					</button>
					<button
						type="button"
						className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-r from-(--custom-yellow-gradient) to-(--custom-orange-gradient) text-xs font-semibold text-white cursor-pointer"
					>
						1
					</button>
					<button
						type="button"
						className="flex h-8 w-8 items-center justify-center rounded-lg hover:border hover:border-(--custom-border-glass) text-xs font-medium text-(--custom-foreground-secondary) cursor-pointer"
					>
						2
					</button>
					<button
						type="button"
						className="flex h-8 w-8 items-center justify-center rounded-lg hover:border hover:border-(--custom-border-glass) text-xs font-medium text-(--custom-foreground-secondary) cursor-pointer"
					>
						3
					</button>
					<button
						type="button"
						aria-label="Next page"
						className="flex h-8 w-8 items-center justify-center rounded-lg border border-(--custom-border-glass) text-(--custom-foreground) cursor-pointer"
					>
						<ArrowRight size={15} />
					</button>
				</div>
			</div>
		</section>
	);
}
