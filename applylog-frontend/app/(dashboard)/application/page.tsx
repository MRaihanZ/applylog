import { Suspense } from "react";

import type { Metadata } from "next";

import HeaderDashboard from "../_components/headerDashboard";
import DashboardSmallCard from "../_components/dashboardSmallCard";
import ApplicationTable from "../_components/applicationTable";
import LoadingHeaderDashboard from "../_components/loadingHeaderDashboard";
import LoadingDashboardSmallCard from "../_components/loadingDashboardSmallCard";

export const metadata: Metadata = {
	title: "Application",
	description: "Application Page | Developed by MRaihanZ",
};

// Generate random application data
const generateRandomData = (length: number, min: number, max: number) =>
	Array.from(
		{ length: length },
		() => Math.floor(Math.random() * (max - min + 1)) + min,
	);

export default function ApplicationPage() {
	const lineChartData = {
		applied: generateRandomData(10, 5, 50),
		inProgress: generateRandomData(10, 5, 50),
		interview: generateRandomData(10, 5, 50),
		accepted: generateRandomData(10, 5, 50),
		rejected: generateRandomData(10, 5, 50),
	};
	return (
		<>
			<Suspense fallback={<LoadingHeaderDashboard />}>
				<HeaderDashboard
					title="Applications"
					description="Manage and track every step of your job search."
					showSearch={false}
					newButtonType="application"
				/>
			</Suspense>
			<div className="flex gap-5 mb-5">
				<Suspense fallback={<LoadingDashboardSmallCard />}>
					<DashboardSmallCard
						type={0}
						totalNumber={lineChartData.applied[0]}
						totalPercentage={12}
						stateIndicator="up"
					/>
				</Suspense>
				<Suspense fallback={<LoadingDashboardSmallCard />}>
					<DashboardSmallCard
						type={1}
						totalNumber={lineChartData.inProgress[0]}
						totalPercentage={27}
						stateIndicator="up"
					/>
				</Suspense>
				<Suspense fallback={<LoadingDashboardSmallCard />}>
					<DashboardSmallCard
						type={2}
						totalNumber={lineChartData.interview[0]}
						totalPercentage={25}
						stateIndicator="up"
					/>
				</Suspense>
				<Suspense fallback={<LoadingDashboardSmallCard />}>
					<DashboardSmallCard
						type={3}
						totalNumber={lineChartData.accepted[0]}
						totalPercentage={0}
						stateIndicator="equal"
					/>
				</Suspense>
				<Suspense fallback={<LoadingDashboardSmallCard />}>
					<DashboardSmallCard
						type={4}
						totalNumber={lineChartData.rejected[0]}
						totalPercentage={17}
						stateIndicator="down"
					/>
				</Suspense>
			</div>
			<div>
				<ApplicationTable />
			</div>
		</>
	);
}
