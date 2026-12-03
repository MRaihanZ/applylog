import { Suspense } from "react";

import type { Metadata } from "next";

import HeaderDashboard from "../_components/headerDashboard";

export const metadata: Metadata = {
	title: "Application",
	description: "Application Page | Developed by MRaihanZ",
};

export default function ApplicationPage() {
	return (
		<>
			<HeaderDashboard
				title="Applications"
				description="Manage and track every step of your job search."
				newButtonType="application"
			/>
		</>
	);
}
