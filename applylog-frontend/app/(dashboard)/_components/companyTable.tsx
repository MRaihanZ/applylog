"use client";

import { useState } from "react";
import {
	Building2,
	BuildingComplex,
	Target,
	BriefcaseBusiness,
	Heart,
	SlidersHorizontal,
	MapPin,
	Ellipsis,
	ArrowLeft,
	ArrowRight,
} from "lucide-react";

type CompanyFilterTab = "all" | "target" | "applied" | "wishlist";

interface CompanyRow {
	name: string;
	website: string;
	industry: string;
	industryStyle: string;
	location: string;
	applications: number;
	lastApplied: string;
}

const FILTER_TABS: {
	id: CompanyFilterTab;
	label: string;
	icon: React.ReactNode;
}[] = [
	{ id: "all", label: "All Companies", icon: <Building2 size={16} /> },
	{ id: "target", label: "Target", icon: <Target size={16} /> },
	{ id: "applied", label: "Applied", icon: <BriefcaseBusiness size={16} /> },
	{ id: "wishlist", label: "Wishlist", icon: <Heart size={16} /> },
];

const SAMPLE_COMPANIES: CompanyRow[] = [
	{
		name: "Google",
		website: "https://google.com",
		industry: "Technology",
		industryStyle:
			"bg-[#42a5f5]/20 text-[#42a5f5] border border-[#42a5f5]/40",
		location: "Jakarta, ID",
		applications: 3,
		lastApplied: "Nov 14, 2026",
	},
	{
		name: "Microsoft",
		website: "https://microsoft.com",
		industry: "Technology",
		industryStyle:
			"bg-[#42a5f5]/20 text-[#42a5f5] border border-[#42a5f5]/40",
		location: "Remote",
		applications: 2,
		lastApplied: "Nov 10, 2026",
	},
	{
		name: "Tokopedia",
		website: "https://tokopedia.com",
		industry: "E-Commerce",
		industryStyle:
			"bg-[#35b779]/20 text-[#35b779] border border-[#35b779]/40",
		location: "Jakarta, ID",
		applications: 4,
		lastApplied: "Nov 05, 2026",
	},
	{
		name: "Shopee",
		website: "https://shopee.co.id",
		industry: "E-Commerce",
		industryStyle:
			"bg-[#35b779]/20 text-[#35b779] border border-[#35b779]/40",
		location: "Jakarta, ID",
		applications: 3,
		lastApplied: "Nov 01, 2026",
	},
	{
		name: "Traveloka",
		website: "https://traveloka.com",
		industry: "Travel / Tech",
		industryStyle:
			"bg-[#a855f7]/20 text-[#c084fc] border border-[#a855f7]/40",
		location: "Remote",
		applications: 2,
		lastApplied: "Oct 28, 2026",
	},
];

export default function CompanyTable() {
	const [activeTab, setActiveTab] = useState<CompanyFilterTab>("all");
	const [industryFilter, setIndustryFilter] = useState<string>("all");
	const [locationFilter, setLocationFilter] = useState<string>("all");

	return (
		<section className="w-full h-full">
			{/* Filter Bar */}
			<div className="flex flex-wrap items-center justify-between gap-4 mb-5 pt-5 border-t border-t-(--custom-border-glass)">
				<div className="flex items-center gap-6 border-b border-b-(--custom-border-glass)">
					{FILTER_TABS.map((tab) => {
						const isActive = activeTab === tab.id;
						return (
							<button
								key={tab.id}
								type="button"
								onClick={() => setActiveTab(tab.id)}
								className={`flex items-center gap-2 pb-3 text-sm font-medium transition-colors cursor-pointer -mb-px border-b-2 ${
									isActive
										? "border-(--custom-primary) text-(--custom-foreground)"
										: "border-transparent text-(--custom-foreground-muted) hover:text-(--custom-foreground)"
								}`}
							>
								{tab.icon}
								{tab.label}
							</button>
						);
					})}
				</div>

				<div className="flex items-center gap-3">
					<select
						name="industryFilter"
						value={industryFilter}
						onChange={(e) => setIndustryFilter(e.target.value)}
						className="px-3 py-2 rounded-xl border border-(--custom-border-glass) bg-(--custom-surface) text-sm text-(--custom-foreground) cursor-pointer"
					>
						<option value="all" className="bg-(--custom-surface)">
							All Industries
						</option>
						<option value="Technology" className="bg-(--custom-surface)">
							Technology
						</option>
						<option value="E-Commerce" className="bg-(--custom-surface)">
							E-Commerce
						</option>
						<option value="Travel / Tech" className="bg-(--custom-surface)">
							Travel / Tech
						</option>
					</select>

					<select
						name="locationFilter"
						value={locationFilter}
						onChange={(e) => setLocationFilter(e.target.value)}
						className="px-3 py-2 rounded-xl border border-(--custom-border-glass) bg-(--custom-surface) text-sm text-(--custom-foreground) cursor-pointer"
					>
						<option value="all" className="bg-(--custom-surface)">
							All Locations
						</option>
						<option value="Jakarta, ID" className="bg-(--custom-surface)">
							Jakarta, ID
						</option>
						<option value="Remote" className="bg-(--custom-surface)">
							Remote
						</option>
					</select>

					<button
						type="button"
						className="flex items-center gap-2 px-3 py-2 rounded-xl border border-(--custom-border-glass) bg-(--custom-surface) text-sm text-(--custom-foreground) hover:bg-(--custom-surface-hover) cursor-pointer"
					>
						<SlidersHorizontal size={16} />
						More Filters
					</button>
				</div>
			</div>

			{/* Table */}
			<table className="w-full h-full table-auto border-collapse">
				<thead className="bg-(--custom-border-glass)/60">
					<tr>
						<th
							colSpan={2}
							className="rounded-tl-xl py-2.5 ps-5 text-sm font-medium text-start"
						>
							Company
						</th>
						<th className="py-2.5 text-sm font-medium text-start">Industry</th>
						<th className="py-2.5 text-sm font-medium text-start">Location</th>
						<th className="py-2.5 text-sm font-medium text-start">
							Applications
						</th>
						<th className="py-2.5 text-sm font-medium text-start">
							Last Applied
						</th>
						<th className="rounded-tr-xl py-2.5 pe-5 text-sm font-medium text-end">
							Actions
						</th>
					</tr>
				</thead>
				<tbody>
					{SAMPLE_COMPANIES.map((company) => (
						<tr
							key={company.name}
							className="border-b border-b-(--custom-border-glass) hover:bg-(--custom-border-glass)/40"
						>
							<td className="w-14 whitespace-nowrap py-3 ps-3">
								<BuildingComplex size={44} className="p-2" />
							</td>
							<td className="py-3">
								<p className="text-sm font-medium text-(--custom-foreground)">
									{company.name}
								</p>
								<a
									href={company.website}
									target="_blank"
									rel="noopener noreferrer"
									className="text-xs text-(--custom-foreground-muted) hover:underline"
								>
									{company.website}
								</a>
							</td>
							<td className="py-3">
								<span
									className={`inline-block w-fit rounded-xl py-1 px-3 text-xs font-semibold ${company.industryStyle}`}
								>
									{company.industry}
								</span>
							</td>
							<td className="py-3">
								<span className="flex items-center gap-1.5 text-sm text-(--custom-foreground-secondary)">
									<MapPin
										size={15}
										className="text-(--custom-foreground-muted)"
									/>
									{company.location}
								</span>
							</td>
							<td className="py-3">
								<span className="inline-flex items-center justify-center min-w-8 rounded-lg border border-(--custom-border-glass) bg-(--custom-surface-secondary) px-2.5 py-1 text-xs font-medium text-(--custom-foreground)">
									{company.applications}
								</span>
							</td>
							<td className="py-3 text-sm text-(--custom-foreground-secondary)">
								{company.lastApplied}
							</td>
							<td className="py-3 pe-5 text-end">
								<button
									type="button"
									aria-label={`Actions for ${company.name}`}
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
			<div className="flex items-center justify-between mt-5">
				<p className="text-xs text-(--custom-foreground-muted)">
					Showing 1–5 of 32 companies
				</p>
				<div className="flex items-center gap-2">
					<button
						type="button"
						aria-label="Previous page"
						className="flex h-8 w-8 items-center justify-center rounded-lg border border-(--custom-border-glass) bg-(--custom-surface) text-(--custom-foreground-muted) hover:bg-(--custom-surface-hover) cursor-pointer"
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
						className="flex h-8 w-8 items-center justify-center rounded-lg border border-(--custom-border-glass) bg-(--custom-surface) text-xs font-medium text-(--custom-foreground-secondary) hover:bg-(--custom-surface-hover) cursor-pointer"
					>
						2
					</button>
					<button
						type="button"
						className="flex h-8 w-8 items-center justify-center rounded-lg border border-(--custom-border-glass) bg-(--custom-surface) text-xs font-medium text-(--custom-foreground-secondary) hover:bg-(--custom-surface-hover) cursor-pointer"
					>
						3
					</button>
					<button
						type="button"
						aria-label="Next page"
						className="flex h-8 w-8 items-center justify-center rounded-lg border border-(--custom-border-glass) bg-(--custom-surface) text-(--custom-foreground-muted) hover:bg-(--custom-surface-hover) cursor-pointer"
					>
						<ArrowRight size={15} />
					</button>
				</div>
			</div>
		</section>
	);
}
