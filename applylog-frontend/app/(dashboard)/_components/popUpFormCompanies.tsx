"use client";

import { useState, useRef, DragEvent, ChangeEvent, SubmitEvent } from "react";
import {
	Building2,
	X,
	Link2,
	Tag,
	MapPin,
	CloudUpload,
	Info,
	Check,
	FileImage,
} from "lucide-react";

interface PopUpFormCompaniesProps {
	isOpen?: boolean;
	onClose?: () => void;
}

const MAX_VARCHAR_LENGTH = 255;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export default function PopUpFormCompanies({
	isOpen,
	onClose,
}: PopUpFormCompaniesProps) {
	const [internalOpen, setInternalOpen] = useState<boolean>(true);
	const visible = isOpen !== undefined ? isOpen : internalOpen;

	const [companyName, setCompanyName] = useState<string>("");
	const [website, setWebsite] = useState<string>("");
	const [industry, setIndustry] = useState<string>("");
	const [location, setLocation] = useState<string>("");
	const [imageFile, setImageFile] = useState<File | null>(null);
	const [isDragging, setIsDragging] = useState<boolean>(false);

	const imageInputRef = useRef<HTMLInputElement>(null);

	const handleClose = () => {
		if (onClose) {
			onClose();
		} else {
			setInternalOpen(false);
		}
	};

	const validateAndSetImage = (selected?: File) => {
		if (!selected) return;
		if (selected.size > MAX_FILE_SIZE_BYTES) {
			alert("File size exceeds 5 MB limit.");
			return;
		}
		setImageFile(selected);
	};

	const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
		validateAndSetImage(e.target.files?.[0]);
	};

	const handleDrop = (e: DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		setIsDragging(false);
		validateAndSetImage(e.dataTransfer.files?.[0]);
	};

	const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		const payload = {
			companyName,
			website,
			industry,
			location,
			image: imageFile ? imageFile.name : null,
		};
		alert(JSON.stringify(payload, null, 2));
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
				<div className="relative flex items-center justify-between border-b border-(--custom-border-glass)/60 px-6 pt-6 pb-4">
					<div className="flex items-center gap-3.5">
						<div className="flex h-11 w-11 items-center justify-center rounded-xl border border-(--custom-orange-burnt)/40 bg-linear-to-br from-(--custom-yellow-gradient)/25 to-(--custom-orange-gradient)/25 shadow-[0_0_20px_rgba(251,174,60,0.2)]">
							<Building2 size={22} className="text-(--custom-primary)" />
						</div>
						<div>
							<h2 className="text-xl font-semibold text-(--custom-foreground)">
								Add New Company
							</h2>
							<p className="text-xs text-(--custom-foreground-muted)">
								Save company details to organize your applications.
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
					<div className="px-6 py-5 space-y-4">
						{/* Company Name */}
						<div className="flex flex-col gap-1.5">
							<label
								htmlFor="companyName"
								className="text-xs font-medium text-(--custom-foreground)"
							>
								Company Name{" "}
								<span className="text-(--custom-orange-bright)">*</span>
							</label>
							<div className="relative">
								<Building2
									size={16}
									className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--custom-foreground-muted)"
								/>
								<input
									id="companyName"
									name="companyName"
									type="text"
									required
									maxLength={MAX_VARCHAR_LENGTH}
									value={companyName}
									onChange={(e) => setCompanyName(e.target.value)}
									placeholder="e.g. Google"
									className="w-full rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) py-2.5 pl-10 pr-3.5 text-sm text-(--custom-foreground) placeholder:text-(--custom-foreground-disabled) focus:border-(--custom-border-focus) focus:outline-none"
								/>
							</div>
						</div>

						{/* Website & Industry */}
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
							<div className="flex flex-col gap-1.5">
								<label
									htmlFor="website"
									className="text-xs font-medium text-(--custom-foreground)"
								>
									Website
								</label>
								<div className="relative">
									<Link2
										size={16}
										className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--custom-foreground-muted)"
									/>
									<input
										id="website"
										name="website"
										type="url"
										value={website}
										onChange={(e) => setWebsite(e.target.value)}
										placeholder="https://company.com"
										className="w-full rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) py-2.5 pl-10 pr-3.5 text-sm text-(--custom-foreground) placeholder:text-(--custom-foreground-disabled) focus:border-(--custom-border-focus) focus:outline-none"
									/>
								</div>
							</div>

							<div className="flex flex-col gap-1.5">
								<label
									htmlFor="industry"
									className="text-xs font-medium text-(--custom-foreground)"
								>
									Industry
								</label>
								<div className="relative">
									<Tag
										size={16}
										className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--custom-foreground-muted)"
									/>
									<input
										id="industry"
										name="industry"
										type="text"
										maxLength={MAX_VARCHAR_LENGTH}
										value={industry}
										onChange={(e) => setIndustry(e.target.value)}
										placeholder="e.g. Technology"
										className="w-full rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) py-2.5 pl-10 pr-3.5 text-sm text-(--custom-foreground) placeholder:text-(--custom-foreground-disabled) focus:border-(--custom-border-focus) focus:outline-none"
									/>
								</div>
							</div>
						</div>

						{/* Location & Company Logo / Image */}
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 items-start">
							<div className="flex flex-col gap-1.5">
								<label
									htmlFor="companyLocation"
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
										id="companyLocation"
										name="location"
										type="text"
										maxLength={MAX_VARCHAR_LENGTH}
										value={location}
										onChange={(e) => setLocation(e.target.value)}
										placeholder="e.g. Jakarta, Indonesia"
										className="w-full rounded-xl border border-(--custom-border-glass) bg-(--custom-surface-secondary) py-2.5 pl-10 pr-3.5 text-sm text-(--custom-foreground) placeholder:text-(--custom-foreground-disabled) focus:border-(--custom-border-focus) focus:outline-none"
									/>
								</div>
							</div>

							<div className="flex flex-col gap-1.5">
								<label className="text-xs font-medium text-(--custom-foreground)">
									Company Logo / Image{" "}
									<span className="font-normal text-(--custom-foreground-muted)">
										(Optional)
									</span>
								</label>
								<input
									ref={imageInputRef}
									type="file"
									accept=".jpg,.jpeg,.png"
									className="hidden"
									onChange={handleFileChange}
								/>
								<div
									onClick={() => imageInputRef.current?.click()}
									onDragOver={(e) => {
										e.preventDefault();
										setIsDragging(true);
									}}
									onDragLeave={() => setIsDragging(false)}
									onDrop={handleDrop}
									className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed px-4 py-5 text-center transition-colors cursor-pointer ${
										isDragging
											? "border-(--custom-primary) bg-(--custom-primary)/10"
											: "border-(--custom-border) bg-(--custom-surface-secondary)/50 hover:border-(--custom-primary)/60"
									}`}
								>
									{imageFile ? (
										<>
											<FileImage
												size={22}
												className="text-(--custom-primary)"
											/>
											<p className="max-w-full truncate text-xs font-medium text-(--custom-foreground)">
												{imageFile.name}
											</p>
											<button
												type="button"
												onClick={(e) => {
													e.stopPropagation();
													setImageFile(null);
													if (imageInputRef.current) {
														imageInputRef.current.value = "";
													}
												}}
												className="text-[11px] text-(--custom-error) hover:underline cursor-pointer"
											>
												Remove image
											</button>
										</>
									) : (
										<>
											<CloudUpload
												size={22}
												className="text-(--custom-foreground-muted)"
											/>
											<p className="text-xs font-medium text-(--custom-foreground-secondary)">
												Click or drag file to upload
											</p>
											<p className="text-[11px] text-(--custom-foreground-muted)">
												JPG, PNG (Max 5 MB)
											</p>
										</>
									)}
								</div>
							</div>
						</div>
					</div>

					{/* Footer */}
					<div className="flex flex-wrap items-center justify-between gap-3 border-t border-(--custom-border-glass)/60 px-6 py-4">
						<p className="flex items-center gap-1.5 text-xs text-(--custom-foreground-muted)">
							<Info size={15} />
							You can update these details later.
						</p>
						<div className="flex items-center gap-3">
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
								Save Company
							</button>
						</div>
					</div>
				</form>
			</div>
		</div>
	);
}
