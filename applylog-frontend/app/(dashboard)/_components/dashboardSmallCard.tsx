"use client";

import {
	BriefcaseBusiness,
	ArrowUp,
	ArrowDown,
	ArrowRight,
	Send,
	Check,
	Handshake,
	X,
	Building2,
	Target,
	Heart,
} from "lucide-react";

type CardCategory = "application" | "company";

const TITLE_INDEX: Record<CardCategory, Record<number, string>> = {
	application: {
		0: "Total Applications",
		1: "In Progress",
		2: "Interview",
		3: "Accepted",
		4: "Rejected",
	},
	company: {
		0: "Total Companies",
		1: "Target Companies",
		2: "Applied To",
		3: "Wishlist",
	},
};

const ICON_INDEX: Record<CardCategory, Record<number, React.ReactNode>> = {
	application: {
		0: <BriefcaseBusiness size={30} color="#FBAE3C" />,
		1: <Send size={30} color="#42a5f5" />,
		2: <Check size={30} color="#35b779" />,
		3: <Handshake size={30} color="#bae721" />,
		4: <X size={30} color="#ef5350" />,
	},
	company: {
		0: <Building2 size={30} color="#FBAE3C" />,
		1: <Target size={30} color="#42a5f5" />,
		2: <BriefcaseBusiness size={30} color="#35b779" />,
		3: <Heart size={30} color="#ef5350" />,
	},
};

const BG_INDEX: Record<CardCategory, Record<number, string>> = {
	application: {
		0: "flex justify-center items-center rounded-full p-3 bg-[#FBAE3C]/40",
		1: "flex justify-center items-center rounded-full p-3 bg-[#42a5f5]/40",
		2: "flex justify-center items-center rounded-full p-3 bg-[#35b779]/40",
		3: "flex justify-center items-center rounded-full p-3 bg-[#bae721]/40",
		4: "flex justify-center items-center rounded-full p-3 bg-[#ef5350]/40",
	},
	company: {
		0: "flex justify-center items-center rounded-full p-3 bg-[#FBAE3C]/40",
		1: "flex justify-center items-center rounded-full p-3 bg-[#42a5f5]/40",
		2: "flex justify-center items-center rounded-full p-3 bg-[#35b779]/40",
		3: "flex justify-center items-center rounded-full p-3 bg-[#ef5350]/40",
	},
};

const BG_HOVER_INDEX: Record<CardCategory, Record<number, string>> = {
	application: {
		0: "flex-1 flex items-center justify-center gap-5 border border-(--custom-border-glass) bg-(--custom-border)/20 rounded-xl py-4 hover:border-(--custom-orange-burnt) hover:bg-(--custom-orange-burnt)/50",
		1: "flex-1 flex items-center justify-center gap-5 border border-(--custom-border-glass) bg-(--custom-border)/20 rounded-xl py-4 hover:border-[#42a5f5] hover:bg-[#42a5f5]/50",
		2: "flex-1 flex items-center justify-center gap-5 border border-(--custom-border-glass) bg-(--custom-border)/20 rounded-xl py-4 hover:border-[#35b779] hover:bg-[#35b779]/50",
		3: "flex-1 flex items-center justify-center gap-5 border border-(--custom-border-glass) bg-(--custom-border)/20 rounded-xl py-4 hover:border-[#bae721] hover:bg-[#bae721]/50",
		4: "flex-1 flex items-center justify-center gap-5 border border-(--custom-border-glass) bg-(--custom-border)/20 rounded-xl py-4 hover:border-[#ef5350] hover:bg-[#ef5350]/50",
	},
	company: {
		0: "flex-1 flex items-center justify-center gap-5 border border-(--custom-border-glass) bg-(--custom-border)/20 rounded-xl py-4 hover:border-(--custom-orange-burnt) hover:bg-(--custom-orange-burnt)/50",
		1: "flex-1 flex items-center justify-center gap-5 border border-(--custom-border-glass) bg-(--custom-border)/20 rounded-xl py-4 hover:border-[#42a5f5] hover:bg-[#42a5f5]/50",
		2: "flex-1 flex items-center justify-center gap-5 border border-(--custom-border-glass) bg-(--custom-border)/20 rounded-xl py-4 hover:border-[#35b779] hover:bg-[#35b779]/50",
		3: "flex-1 flex items-center justify-center gap-5 border border-(--custom-border-glass) bg-(--custom-border)/20 rounded-xl py-4 hover:border-[#ef5350] hover:bg-[#ef5350]/50",
	},
};

interface Props {
	category?: CardCategory;
	type: number;
	totalNumber: number;
	totalPercentage: number;
	stateIndicator: string;
}

//* DashboardSmallCard props
//* category: props for choosing application or company card set (default: "application")
//* type: props for choosing the type of card component
//* type (application): 0-4 [Total Applications, In Progress, Interview, Accepted, Rejected]
//* type (company): 0-3 [Total Companies, Target Companies, Applied To, Wishlist]
//* totalNumber: props for the total number from each type
//* totalPercentage: props for the total percentage number from each type
//* stateIndicator: props for indicate an upward trend or downward trend
//* stateIndicator: [up, equal, down]
export default function DashboardSmallCard({
	category = "application",
	type,
	totalNumber,
	totalPercentage,
	stateIndicator,
}: Props) {
	return (
		<div className={BG_HOVER_INDEX[category][type]}>
			<section className={BG_INDEX[category][type]}>
				{ICON_INDEX[category][type]}
			</section>
			<section>
				<p className="text-xs">{TITLE_INDEX[category][type]}</p>
				<p className="text-3xl my-1">{totalNumber}</p>
				<div className="flex text-xs gap-1">
					{stateIndicator === "up" && totalPercentage !== 0 ? (
						<ArrowUp size={15} color="#35b779" />
					) : stateIndicator === "equal" ? (
						<ArrowRight size={15} color="#f5f5f5" />
					) : (
						<ArrowDown size={15} color="#ef5350" />
					)}
					<span
						className={
							stateIndicator === "up" && totalPercentage !== 0
								? "text-(--custom-success)"
								: stateIndicator === "down"
									? "text-(--custom-error)"
									: ""
						}
					>
						{stateIndicator === "up" && totalPercentage !== 0
							? "+" + totalPercentage + "%"
							: stateIndicator === "down"
								? "-" + totalPercentage + "%"
								: ""}
					</span>
					{stateIndicator !== "equal" ? (
						<p>from last month</p>
					) : (
						<p>No change</p>
					)}
				</div>
			</section>
		</div>
	);
}
