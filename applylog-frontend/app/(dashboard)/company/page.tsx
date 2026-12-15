import { Suspense } from "react";

import type { Metadata } from "next";

import HeaderDashboard from "../_components/headerDashboard";
import DashboardSmallCard from "../_components/dashboardSmallCard";
import LoadingHeaderDashboard from "../_components/loadingHeaderDashboard";
import LoadingDashboardSmallCard from "../_components/loadingDashboardSmallCard";
import CompanyTable from "../_components/companyTable";

export const metadata: Metadata = {
	title: "Companies",
	description: "Companies Page | Developed by MRaihanZ",
};

export default function CompanyPage() {
	return (
		<>
			<Suspense fallback={<LoadingHeaderDashboard />}>
				<HeaderDashboard
					title="Companies"
					description="Manage company information and track your target companies."
					showSearch={true}
					newButtonType="company"
				/>
			</Suspense>
			<div className="flex gap-5 mb-5">
				<Suspense fallback={<LoadingDashboardSmallCard />}>
					<DashboardSmallCard
						category="company"
						type={0}
						totalNumber={32}
						totalPercentage={14}
						stateIndicator="up"
					/>
				</Suspense>
				<Suspense fallback={<LoadingDashboardSmallCard />}>
					<DashboardSmallCard
						category="company"
						type={1}
						totalNumber={12}
						totalPercentage={20}
						stateIndicator="up"
					/>
				</Suspense>
				<Suspense fallback={<LoadingDashboardSmallCard />}>
					<DashboardSmallCard
						category="company"
						type={2}
						totalNumber={18}
						totalPercentage={12}
						stateIndicator="up"
					/>
				</Suspense>
				<Suspense fallback={<LoadingDashboardSmallCard />}>
					<DashboardSmallCard
						category="company"
						type={3}
						totalNumber={8}
						totalPercentage={0}
						stateIndicator="equal"
					/>
				</Suspense>
			</div>
			<div>
				<CompanyTable />
			</div>
		</>
	);
}
