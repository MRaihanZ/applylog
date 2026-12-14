"use client";

import { useState, useRef, DragEvent, ChangeEvent, SubmitEvent } from "react";
import {
	BriefcaseBusiness,
	X,
	Search,
	ChevronDown,
	MapPin,
	Link2,
	CalendarDays,
	Upload,
	Check,
	FileText,
} from "lucide-react";

interface PopUpFormApplicationsProps {
	isOpen?: boolean;
	onClose?: () => void;
}

const EMPLOYMENT_TYPES = [
	"Full-Time",
	"Part-Time",
	"Contract",
	"Internship",
	"Freelance",
];

const CURRENCIES = ["IDR", "USD", "SGD", "EUR", "GBP", "AUD"];

const APPLICATION_STATUSES = [
	"Wishlist",
	"Applied",
	"Under Review",
	"Assessment",
	"Interview",
	"Offer Received",
	"Hired",
	"Rejected",
	"Withdrawn",
	"Ghosted",
	"Expired",
];

const MAX_DESCRIPTION_LENGTH = 1000;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

interface FileUploadFieldProps {
	label: string;
	file: File | null;
	onFileChange: (file: File | null) => void;
}

function FileUploadField({ label, file, onFileChange }: FileUploadFieldProps) {
	const [isDragging, setIsDragging] = useState<boolean>(false);
	const inputRef = useRef<HTMLInputElement>(null);

	const validateAndSet = (selected?: File) => {
		if (!selected) return;
		if (selected.size > MAX_FILE_SIZE_BYTES) {
			alert("File size exceeds 5 MB limit.");
			return;
		}
		onFileChange(selected);
	};

	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		validateAndSet(e.target.files?.[0]);
	};

	const handleDrop = (e: DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		setIsDragging(false);
		validateAndSet(e.dataTransfer.files?.[0]);
	};

	return (
		<div className="flex flex-col gap-1.5">
			<label className="text-xs font-medium text-(--custom-foreground)">
				{label}
			</label>
			<input
				ref={inputRef}
				type="file"
				accept=".pdf,.docx"
				className="hidden"
				onChange={handleChange}
			/>
			<div
				onClick={() => inputRef.current?.click()}
				onDragOver={(e) => {
					e.preventDefault();
					setIsDragging(true);
				}}
				onDragLeave={() => setIsDragging(false)}
				onDrop={handleDrop}
				className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed px-4 py-4 text-center transition-colors cursor-pointer ${
					isDragging
						? "border-(--custom-primary) bg-(--custom-primary)/10"
						: "border-(--custom-border) bg-(--custom-surface-secondary)/50 hover:border-(--custom-primary)/60"
				}`}
			>
				{file ? (
					<>
						<FileText size={20} className="text-(--custom-primary)" />
						<p className="max-w-full truncate text-xs font-medium text-(--custom-foreground)">
							{file.name}
						</p>
						<button
							type="button"
							onClick={(e) => {
								e.stopPropagation();
								onFileChange(null);
							}}
							className="text-[11px] text-(--custom-error) hover:underline cursor-pointer"
						>
							Remove file
						</button>
					</>
				) : (
					<>
						<Upload size={20} className="text-(--custom-foreground-muted)" />
						<p className="text-xs text-(--custom-foreground-secondary)">
							Click or drag file to upload
						</p>
						<p className="text-[11px] text-(--custom-foreground-muted)">
							PDF, DOCX (Max 5 MB)
						</p>
					</>
				)}
			</div>
		</div>
	);
}

export default function PopUpFormApplications({
	isOpen,
	onClose,
}: PopUpFormApplicationsProps) {
	const [internalOpen, setInternalOpen] = useState<boolean>(true);
	const visible = isOpen !== undefined ? isOpen : internalOpen;

	const [company, setCompany] = useState<string>("");
	const [jobTitle, setJobTitle] = useState<string>("");
	const [employmentType, setEmploymentType] = useState<string>("Full-Time");
	const [location, setLocation] = useState<string>("");
	const [jobUrl, setJobUrl] = useState<string>("");
	const [salaryMin, setSalaryMin] = useState<string>("");
	const [salaryMax, setSalaryMax] = useState<string>("");
	const [currency, setCurrency] = useState<string>("IDR");
	const [status, setStatus] = useState<string>("Applied");
	const [appliedDate, setAppliedDate] = useState<string>("2026-11-14");
	const [deadline, setDeadline] = useState<string>("2026-11-30");
	const [description, setDescription] = useState<string>("");

	const [cvFile, setCvFile] = useState<File | null>(null);
	const [resumeFile, setResumeFile] = useState<File | null>(null);

	const handleClose = () => {
		if (onClose) {
			onClose();
		} else {
			setInternalOpen(false);
		}
	};

	const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		handleClose();
	};

	if (!visible) return null;

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
			onClick={handleClose}
		>
			<div
				className="relative w-full max-w-2xl rounded-2xl border border-(--custom-orange-burnt)/35 bg-(--custom-surface) shadow-[0_0_50px_rgba(232,121,32,0.18)] overflow-hidden"
				onClick={(e) => e.stopPropagation()}
			>
				{/* Subtle top-left warm glow */}
				<div className="pointer-events-none absolute -top-20 -left-20 h-56 w-56 rounded-full bg-(--custom-orange-burnt)/20 blur-3xl" />

				{/* Header */}
				<div className="relative flex items-center justify-between px-6 pt-6 pb-4">
					<div className="flex items-center gap-3.5">
						<div className="flex h-11 w-11 items-center justify-center rounded-xl border border-(--custom-orange-burnt)/40 bg-linear-to-br from-(--custom-yellow-gradient)/25 to-(--custom-orange-gradient)/25 shadow-[0_0_20px_rgba(251,174,60,0.2)]">
							<BriefcaseBusiness
								size={22}
								className="text-(--custom-primary)"
							/>
						</div>
						<div>
							<h2 className="text-xl font-semibold text-(--custom-foreground)">
								Add New Application
							</h2>
							<p className="text-xs text-(--custom-foreground-muted)">
								Keep your job search organized.
							</p>
						</div>
					</div>
					<button
						type="button"
						onClick={handleClose}
						aria-label="Close modal"
						className="rounded-lg p-1.5 text-(--custom-foreground-muted) transition-colors hover:bg-(--custom-surface-hover) hover:text-(--custom-foreground) cursor-pointer"
					>
						<X size={20} />
					</button>
				</div>

				{/* Form */}
				<form onSubmit={handleSubmit}>
					<div className="max-h-[70vh] overflow-y-auto px-6 py-2 space-y-4">
						{/* Company */}
						<div className="flex flex-col gap-1.5">
							<label
								htmlFor="company"
								className="text-xs font-medium text-(--custom-foreground)"
							>
								Company <span className="text-(--custom-orange-bright)">*</span>
							</label>
							<div className="relative">
								<Search
									size={16}
									className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--custom-foreground-muted)"
								/>
								<input
									id="company"
									name="company"
									type="text"
									required
									maxLength={255}
									value={company}
									onChange={(e) => setCompany(e.target.value)}
									placeholder="Search or add a company"
									className="w-full rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) py-2.5 pl-10 pr-9 text-sm text-(--custom-foreground) placeholder:text-(--custom-foreground-disabled) focus:border-(--custom-border-focus) focus:outline-none"
								/>
								<ChevronDown
									size={16}
									className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-(--custom-foreground-muted)"
								/>
							</div>
						</div>

						{/* Job Title & Employment Type */}
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
							<div className="flex flex-col gap-1.5">
								<label
									htmlFor="jobTitle"
									className="text-xs font-medium text-(--custom-foreground)"
								>
									Job Title{" "}
									<span className="text-(--custom-orange-bright)">*</span>
								</label>
								<input
									id="jobTitle"
									name="jobTitle"
									type="text"
									required
									maxLength={255}
									value={jobTitle}
									onChange={(e) => setJobTitle(e.target.value)}
									placeholder="e.g., Frontend Developer"
									className="w-full rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) px-3.5 py-2.5 text-sm text-(--custom-foreground) placeholder:text-(--custom-foreground-disabled) focus:border-(--custom-border-focus) focus:outline-none"
								/>
							</div>

							<div className="flex flex-col gap-1.5">
								<label
									htmlFor="employmentType"
									className="text-xs font-medium text-(--custom-foreground)"
								>
									Employment Type{" "}
									<span className="text-(--custom-orange-bright)">*</span>
								</label>
								<div className="relative">
									<select
										id="employmentType"
										name="employmentType"
										required
										value={employmentType}
										onChange={(e) => setEmploymentType(e.target.value)}
										className="w-full appearance-none rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) px-3.5 py-2.5 pr-9 text-sm text-(--custom-foreground) focus:border-(--custom-border-focus) focus:outline-none cursor-pointer"
									>
										{EMPLOYMENT_TYPES.map((type) => (
											<option
												key={type}
												value={type}
												className="bg-(--custom-surface)"
											>
												{type}
											</option>
										))}
									</select>
									<ChevronDown
										size={16}
										className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-(--custom-foreground-muted)"
									/>
								</div>
							</div>
						</div>

						{/* Location & Job URL */}
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
							<div className="flex flex-col gap-1.5">
								<label
									htmlFor="location"
									className="text-xs font-medium text-(--custom-foreground)"
								>
									Location
								</label>
								<div className="relative">
									<MapPin
										size={16}
										className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--custom-foreground-muted)"
									/>
									<input
										id="location"
										name="location"
										type="text"
										maxLength={255}
										value={location}
										onChange={(e) => setLocation(e.target.value)}
										placeholder="e.g., Remote, Jakarta"
										className="w-full rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) py-2.5 pl-10 pr-3.5 text-sm text-(--custom-foreground) placeholder:text-(--custom-foreground-disabled) focus:border-(--custom-border-focus) focus:outline-none"
									/>
								</div>
							</div>

							<div className="flex flex-col gap-1.5">
								<label
									htmlFor="jobUrl"
									className="text-xs font-medium text-(--custom-foreground)"
								>
									Job URL
								</label>
								<div className="relative">
									<Link2
										size={16}
										className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--custom-foreground-muted)"
									/>
									<input
										id="jobUrl"
										name="jobUrl"
										type="url"
										value={jobUrl}
										onChange={(e) => setJobUrl(e.target.value)}
										placeholder="https://careers.company.com/..."
										className="w-full rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) py-2.5 pl-10 pr-3.5 text-sm text-(--custom-foreground) placeholder:text-(--custom-foreground-disabled) focus:border-(--custom-border-focus) focus:outline-none"
									/>
								</div>
							</div>
						</div>

						{/* Salary Range & Currency */}
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
							<div className="flex flex-col gap-1.5 sm:col-span-2">
								<label className="text-xs font-medium text-(--custom-foreground)">
									Salary Range{" "}
									<span className="text-(--custom-orange-bright)">*</span>
								</label>
								<div className="flex items-center gap-2.5">
									<div className="flex-1 rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) px-3.5 py-1.5 focus-within:border-(--custom-border-focus)">
										<span className="block text-[11px] text-(--custom-foreground-muted)">
											Min
										</span>
										<input
											id="salaryMin"
											name="salaryMin"
											type="text"
											inputMode="numeric"
											required
											value={salaryMin}
											onChange={(e) => setSalaryMin(e.target.value)}
											placeholder="e.g., 10,000,000"
											className="w-full bg-transparent text-sm text-(--custom-foreground) placeholder:text-(--custom-foreground-disabled) focus:outline-none"
										/>
									</div>
									<span className="text-(--custom-foreground-muted)">-</span>
									<div className="flex-1 rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) px-3.5 py-1.5 focus-within:border-(--custom-border-focus)">
										<span className="block text-[11px] text-(--custom-foreground-muted)">
											Max
										</span>
										<input
											id="salaryMax"
											name="salaryMax"
											type="text"
											inputMode="numeric"
											required
											value={salaryMax}
											onChange={(e) => setSalaryMax(e.target.value)}
											placeholder="e.g., 20,000,000"
											className="w-full bg-transparent text-sm text-(--custom-foreground) placeholder:text-(--custom-foreground-disabled) focus:outline-none"
										/>
									</div>
								</div>
							</div>

							<div className="flex flex-col gap-1.5">
								<label
									htmlFor="currency"
									className="text-xs font-medium text-(--custom-foreground)"
								>
									Currency{" "}
									<span className="text-(--custom-orange-bright)">*</span>
								</label>
								<div className="relative flex-1">
									<select
										id="currency"
										name="currency"
										required
										value={currency}
										onChange={(e) => setCurrency(e.target.value)}
										className="h-full w-full appearance-none rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) px-3.5 py-2.5 pr-9 text-sm text-(--custom-foreground) focus:border-(--custom-border-focus) focus:outline-none cursor-pointer"
									>
										{CURRENCIES.map((curr) => (
											<option
												key={curr}
												value={curr}
												className="bg-(--custom-surface)"
											>
												{curr}
											</option>
										))}
									</select>
									<ChevronDown
										size={16}
										className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-(--custom-foreground-muted)"
									/>
								</div>
							</div>
						</div>

						{/* Application Status, Applied Date, Deadline */}
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
							<div className="flex flex-col gap-1.5">
								<label
									htmlFor="applicationStatus"
									className="text-xs font-medium text-(--custom-foreground)"
								>
									Application Status{" "}
									<span className="text-(--custom-orange-bright)">*</span>
								</label>
								<div className="relative">
									<select
										id="applicationStatus"
										name="applicationStatus"
										required
										value={status}
										onChange={(e) => setStatus(e.target.value)}
										className="w-full appearance-none rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) px-3.5 py-2.5 pr-9 text-sm text-(--custom-foreground) focus:border-(--custom-border-focus) focus:outline-none cursor-pointer"
									>
										{APPLICATION_STATUSES.map((item) => (
											<option
												key={item}
												value={item}
												className="bg-(--custom-surface)"
											>
												{item}
											</option>
										))}
									</select>
									<ChevronDown
										size={16}
										className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-(--custom-foreground-muted)"
									/>
								</div>
							</div>

							<div className="flex flex-col gap-1.5">
								<label
									htmlFor="appliedDate"
									className="text-xs font-medium text-(--custom-foreground)"
								>
									Applied Date{" "}
									<span className="text-(--custom-orange-bright)">*</span>
								</label>
								<div className="relative">
									<CalendarDays
										size={16}
										className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--custom-foreground-muted)"
									/>
									<input
										id="appliedDate"
										name="appliedDate"
										type="date"
										required
										value={appliedDate}
										onChange={(e) => setAppliedDate(e.target.value)}
										className="w-full rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) py-2.5 pl-10 pr-3 text-sm text-(--custom-foreground) focus:border-(--custom-border-focus) focus:outline-none [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:left-3 [&::-webkit-calendar-picker-indicator]:cursor-pointer"
									/>
								</div>
							</div>

							<div className="flex flex-col gap-1.5">
								<label
									htmlFor="deadline"
									className="text-xs font-medium text-(--custom-foreground)"
								>
									Deadline{" "}
									<span className="text-(--custom-orange-bright)">*</span>
								</label>
								<div className="relative">
									<CalendarDays
										size={16}
										className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--custom-foreground-muted)"
									/>
									<input
										id="deadline"
										name="deadline"
										type="date"
										required
										value={deadline}
										onChange={(e) => setDeadline(e.target.value)}
										className="w-full rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) py-2.5 pl-10 pr-3 text-sm text-(--custom-foreground) focus:border-(--custom-border-focus) focus:outline-none [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:left-3 [&::-webkit-calendar-picker-indicator]:cursor-pointer"
									/>
								</div>
							</div>
						</div>

						{/* Description */}
						<div className="flex flex-col gap-1.5">
							<label
								htmlFor="description"
								className="text-xs font-medium text-(--custom-foreground)"
							>
								Description
							</label>
							<div className="relative rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) focus-within:border-(--custom-border-focus)">
								<textarea
									id="description"
									name="description"
									rows={3}
									maxLength={MAX_DESCRIPTION_LENGTH}
									value={description}
									onChange={(e) => setDescription(e.target.value)}
									placeholder="Add notes, job description, or other relevant information..."
									className="w-full resize-none bg-transparent px-3.5 pt-2.5 pb-6 text-sm text-(--custom-foreground) placeholder:text-(--custom-foreground-disabled) focus:outline-none"
								/>
								<span className="pointer-events-none absolute right-3 bottom-2 text-[11px] text-(--custom-foreground-muted)">
									{description.length} / {MAX_DESCRIPTION_LENGTH}
								</span>
							</div>
						</div>

						{/* CV & Resume Upload */}
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
							<FileUploadField
								label="CV"
								file={cvFile}
								onFileChange={setCvFile}
							/>
							<FileUploadField
								label="Resume"
								file={resumeFile}
								onFileChange={setResumeFile}
							/>
						</div>
					</div>

					{/* Footer */}
					<div className="flex items-center justify-end gap-3 px-6 py-5">
						<button
							type="button"
							onClick={handleClose}
							className="rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) px-5 py-2.5 text-sm font-medium text-(--custom-foreground) transition-colors hover:bg-(--custom-surface-hover) cursor-pointer"
						>
							Cancel
						</button>
						<button
							type="submit"
							className="flex items-center gap-2 rounded-xl bg-linear-to-r from-(--custom-yellow-gradient) to-(--custom-orange-gradient) px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-(--custom-orange-gradient)/25 transition-opacity hover:opacity-90 cursor-pointer"
						>
							<Check size={16} />
							Save Application
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
