import { describe, expect, it } from "vitest";

import {
	APPLICATION_STATUSES,
	applicationFormSchema,
	EMPLOYMENT_TYPES,
	MAX_DESCRIPTION_LENGTH,
	MAX_FILE_SIZE_BYTES,
	MAX_POSTGRES_INTEGER,
	MAX_VARCHAR_LENGTH,
} from "@/schemas/application.schema";
import { asciiControlCharacter } from "@/utils/ascii-control-character";

const validBaseData = {
	company: "Google",
	jobTitle: "Frontend Developer",
	employmentType: "Full-Time" as const,
	location: "Remote, Jakarta",
	jobUrl: "https://careers.google.com/jobs/123",
	salaryMin: "10,000,000",
	salaryMax: "20,000,000",
	currency: "IDR" as const,
	status: "Applied" as const,
	appliedDate: "2026-11-14",
	deadline: "2026-11-30",
	description: "Referred by a colleague.",
	cv: null,
	resume: null,
};

describe("applicationFormSchema", () => {
	it("should accept valid complete application form data", () => {
		const result = applicationFormSchema.safeParse(validBaseData);
		expect(result.success).toBe(true);
	});

	it("should accept valid data with nullable/optional fields omitted", () => {
		const result = applicationFormSchema.safeParse({
			company: "Tokopedia",
			jobTitle: "Backend Developer",
			employmentType: "Full-Time",
			salaryMin: "8000000",
			salaryMax: "15000000",
			currency: "IDR",
			status: "Applied",
			appliedDate: "2026-11-14",
			deadline: "2026-11-30",
		});
		expect(result.success).toBe(true);
	});

	// Company & Job Title (VARCHAR 255)
	it("should trim whitespace from company and jobTitle", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			company: "  Microsoft  ",
			jobTitle: "  Software Engineer  ",
		});
		expect(result.success).toBe(true);
		if (result.success) {
			expect(result.data.company).toBe("Microsoft");
			expect(result.data.jobTitle).toBe("Software Engineer");
		}
	});

	it("should reject empty company", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			company: "   ",
		});
		expect(result.success).toBe(false);
	});

	it("should reject company, jobTitle, or location exceeding 255 characters", () => {
		const tooLong = "a".repeat(MAX_VARCHAR_LENGTH + 1);
		expect(
			applicationFormSchema.safeParse({ ...validBaseData, company: tooLong })
				.success,
		).toBe(false);
		expect(
			applicationFormSchema.safeParse({ ...validBaseData, jobTitle: tooLong })
				.success,
		).toBe(false);
		expect(
			applicationFormSchema.safeParse({ ...validBaseData, location: tooLong })
				.success,
		).toBe(false);
	});

	it("should reject ASCII control characters in company", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			company: asciiControlCharacter,
		});
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues).toContainEqual(
				expect.objectContaining({
					path: ["company"],
					message: "Control ASCII characters are not allowed",
				}),
			);
		}
	});

	it("should reject empty jobTitle", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			jobTitle: "",
		});
		expect(result.success).toBe(false);
	});

	// PostgreSQL Enums
	it("should accept all PostgreSQL employment_type enum values", () => {
		for (const employmentType of EMPLOYMENT_TYPES) {
			const result = applicationFormSchema.safeParse({
				...validBaseData,
				employmentType,
			});
			expect(result.success).toBe(true);
		}
	});

	it("should reject invalid employmentType", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			employmentType: "Seasonal",
		});
		expect(result.success).toBe(false);
	});

	it("should accept all PostgreSQL application_statuses enum values", () => {
		for (const status of APPLICATION_STATUSES) {
			const result = applicationFormSchema.safeParse({
				...validBaseData,
				status,
			});
			expect(result.success).toBe(true);
		}
	});

	it("should reject invalid application status", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			status: "In Progress",
		});
		expect(result.success).toBe(false);
	});

	it("should reject invalid currency", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			currency: "JPY",
		});
		expect(result.success).toBe(false);
	});

	// Job URL
	it("should accept empty string for jobUrl", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			jobUrl: "",
		});
		expect(result.success).toBe(true);
	});

	it("should reject invalid jobUrl", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			jobUrl: "not-a-valid-url",
		});
		expect(result.success).toBe(false);
	});

	it("should reject non-http(s) jobUrl", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			jobUrl: "ftp://careers.company.com/job",
		});
		expect(result.success).toBe(false);
	});

	// Salary Range (INTEGER NOT NULL)
	it("should reject empty salaryMin or salaryMax", () => {
		expect(
			applicationFormSchema.safeParse({ ...validBaseData, salaryMin: "" })
				.success,
		).toBe(false);
		expect(
			applicationFormSchema.safeParse({ ...validBaseData, salaryMax: "" })
				.success,
		).toBe(false);
	});

	it("should reject non-integer or decimal salary values", () => {
		expect(
			applicationFormSchema.safeParse({
				...validBaseData,
				salaryMin: "ten million",
			}).success,
		).toBe(false);
		expect(
			applicationFormSchema.safeParse({
				...validBaseData,
				salaryMin: "10000.50",
			}).success,
		).toBe(false);
	});

	it("should reject negative salary values", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			salaryMin: "-5000000",
		});
		expect(result.success).toBe(false);
	});

	it("should reject salary exceeding PostgreSQL 32-bit INTEGER max", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			salaryMax: String(MAX_POSTGRES_INTEGER + 1),
		});
		expect(result.success).toBe(false);
	});

	it("should reject when salaryMin is greater than salaryMax", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			salaryMin: "25,000,000",
			salaryMax: "10,000,000",
		});
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues).toContainEqual(
				expect.objectContaining({
					path: ["salaryMax"],
					message: "Max salary must be greater than or equal to min salary",
				}),
			);
		}
	});

	// Dates (DATE NOT NULL)
	it("should reject invalid date format for appliedDate", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			appliedDate: "14-11-2026",
		});
		expect(result.success).toBe(false);
	});

	it("should reject deadline earlier than appliedDate", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			appliedDate: "2026-11-20",
			deadline: "2026-11-10",
		});
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues).toContainEqual(
				expect.objectContaining({
					path: ["deadline"],
					message: "Deadline must be on or after applied date",
				}),
			);
		}
	});

	it("should accept deadline equal to appliedDate", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			appliedDate: "2026-11-14",
			deadline: "2026-11-14",
		});
		expect(result.success).toBe(true);
	});

	// Description
	it("should allow multiline text in description", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			description: "Line 1\nLine 2",
		});
		expect(result.success).toBe(true);
	});

	it("should reject description exceeding max length", () => {
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			description: "a".repeat(MAX_DESCRIPTION_LENGTH + 1),
		});
		expect(result.success).toBe(false);
	});

	// CV & Resume files (.pdf, .docx only)
	it("should accept valid PDF and DOCX files within size limit", () => {
		const cv = new File(["dummy pdf content"], "my-cv.pdf", {
			type: "application/pdf",
		});
		const resume = new File(["dummy docx content"], "my-resume.docx", {
			type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
		});
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			cv,
			resume,
		});
		expect(result.success).toBe(true);
	});

	it("should reject .doc files since DB schema only allows .pdf and .docx", () => {
		const docFile = new File(["legacy doc"], "legacy.doc", {
			type: "application/msword",
		});
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			cv: docFile,
		});
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues).toContainEqual(
				expect.objectContaining({
					path: ["cv"],
					message: "Only PDF and DOCX files are allowed",
				}),
			);
		}
	});

	it("should reject files larger than 5 MB", () => {
		const oversizedFile = new File(
			[new Uint8Array(MAX_FILE_SIZE_BYTES + 1)],
			"large-cv.pdf",
			{ type: "application/pdf" },
		);
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			cv: oversizedFile,
		});
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues).toContainEqual(
				expect.objectContaining({
					path: ["cv"],
					message: "File size exceeds 5 MB limit",
				}),
			);
		}
	});

	it("should reject unsupported image file types", () => {
		const invalidFile = new File(["image data"], "photo.png", {
			type: "image/png",
		});
		const result = applicationFormSchema.safeParse({
			...validBaseData,
			resume: invalidFile,
		});
		expect(result.success).toBe(false);
		if (!result.success) {
			expect(result.error.issues).toContainEqual(
				expect.objectContaining({
					path: ["resume"],
					message: "Only PDF and DOCX files are allowed",
				}),
			);
		}
	});
});
