"use client";

import { useState, useEffect, useRef, SubmitEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, Search, SlidersHorizontal } from "lucide-react";

import SearchFilter from "./searchFilter";
import PopUpFormApplications from "./popUpFormApplications";
import PopUpFormCompanies from "./popUpFormCompanies";

interface Props {
	title: string;
	description: string;
	showSearch: boolean;
	newButtonType: string;
}

//* HeaderDashboard props
//* title: title about the page
//* description: description about the page
//* newButtonType: type of "new" button in header
//* newButtonType: [application, company]
export default function HeaderDashboard({
	title,
	description,
	showSearch,
	newButtonType,
}: Props) {
	const searchParams = useSearchParams();
	const [csrfToken, setCsrfToken] = useState<string | null>(null);
	const [search, setSearch] = useState<string>("");
	const [searchFocus, setSearchFocus] = useState<boolean>(false);
	const [searchFilter, setSearchFilter] = useState<boolean>(false);
	const [showApplicationPopup, setShowApplicationPopup] =
		useState<boolean>(false);
	const [showCompanyPopup, setShowCompanyPopup] = useState<boolean>(false);

	// Reference to the popup container
	const popupRef = useRef<HTMLDivElement>(null);

	// useEffect for closing the pop up beside the container element pop up
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				popupRef.current &&
				!popupRef.current.contains(event.target as Node)
			) {
				setSearchFilter(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);

		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	const applicationQueryParams = searchParams.get("search");
	const companyQueryParams = searchParams.get("company");
	const appDateQueryParams = searchParams.get("adate");
	const deadlineDateQueryParams = searchParams.get("ddate");
	const statusQueryParams = searchParams.get("status");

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

	const newButton = () => {
		if (newButtonType === "application") {
			setShowApplicationPopup(true);
		} else {
			setShowCompanyPopup(true);
		}
	};

	return (
		<div className="flex justify-between mb-7">
			<section className="flex flex-col justify-between gap-1">
				<h1 className="font-medium text-3xl">{title}</h1>
				<p>{description}</p>
			</section>
			<section className="flex gap-4 items-center">
				<div className="relative flex flex-col" ref={popupRef}>
					{showSearch && (
						<div className="flex border-e border-(--custom-border) pe-4">
							<form onSubmit={handleSearchSubmit} className="relative me-2">
								<Search size={20} className="absolute z-10 top-2 left-3" />
								<input
									name="search"
									type="text"
									value={search}
									onChange={(e) => setSearch(e.currentTarget.value)}
									onFocus={() => setSearchFocus(!searchFocus)}
									placeholder="Search application..."
									className="border border-(--custom-border-glass) bg-(--custom-surface) rounded-xl py-1.5 ps-10 pe-3 w-xs"
								/>
							</form>
							<button
								type="button"
								onClick={() => setSearchFilter(!searchFilter)}
								className="border border-(--custom-border-glass) p-2 bg-(--custom-surface) rounded-xl cursor-pointer"
							>
								<SlidersHorizontal size={20} />
							</button>
						</div>
					)}

					{searchFilter && <SearchFilter />}
				</div>
				<button
					type="button"
					onClick={newButton}
					className="flex items-center justify-center align-middle text-sm gap-2 py-2.5 px-4 rounded-xl bg-linear-to-r from-(--custom-yellow-gradient) hover:from-(--custom-yellow-gradient)/80 to-(--custom-orange-gradient) hover:to-(--custom-orange-gradient)/80 cursor-pointer"
				>
					<Plus size={17} />
					{newButtonType === "application" ? "New Application" : "New Company"}
				</button>
			</section>
			<PopUpFormApplications
				isOpen={showApplicationPopup}
				onClose={() => setShowApplicationPopup(false)}
			/>
			<PopUpFormCompanies
				isOpen={showCompanyPopup}
				onClose={() => setShowCompanyPopup(false)}
			/>
		</div>
	);
}
