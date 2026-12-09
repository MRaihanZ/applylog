export default function LoadingHeaderDashboard() {
	return (
		<div className="flex justify-between mb-7 animate-pulse">
			<section className="flex flex-col justify-between gap-1">
				<div className="h-8 w-44 bg-(--custom-foreground-disabled)/40"></div>
				<div className="h-5 w-120 mt-2 bg-(--custom-foreground-disabled)/40"></div>
			</section>
			<section className="flex gap-4 items-center">
				<div className="relative flex flex-col">
					<div className="flex border-e border-(--custom-border) pe-4">
						<div className="relative me-2">
							<div className="h-8 w-81 bg-(--custom-foreground-disabled)/40"></div>
						</div>
						<div className="h-8 w-8 bg-(--custom-foreground-disabled)/40"></div>
					</div>
				</div>
				<div className="h-8 w-40 bg-(--custom-foreground-disabled)/40"></div>
			</section>
		</div>
	);
}
