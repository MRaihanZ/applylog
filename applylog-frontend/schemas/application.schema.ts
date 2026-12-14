import z from "zod";
import { noControlAsciiCharacter } from "./security.schema";

export const EMPLOYMENT_TYPES = [
	"Full-Time",
	"Part-Time",
	"Contract",
	"Internship",
	"Freelance",
] as const;

export const CURRENCIES = ["IDR", "USD", "SGD", "EUR", "GBP", "AUD"] as const;

export const APPLICATION_STATUSES = [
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
] as const;

export const MAX_VARCHAR_LENGTH = 255;
export const MAX_DESCRIPTION_LENGTH = 1000;
export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_POSTGRES_INTEGER = 2_147_483_647;

const ACCEPTED_FILE_EXTENSIONS = /\.(pdf|docx)$/i;
const ACCEPTED_MIME_TYPES = new Set([
	"application/pdf",
	"application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const INTEGER_SALARY_REGEX = /^\d+(,\d{3})*$|^\d+$/;

function parseSalaryValue(value: string): number {
	return Number(value.replace(/,/g, ""));
}

const requiredSalarySchema = z
	.string()
	.trim()
	.min(1, "Salary is required")
	.refine(
		(val) => INTEGER_SALARY_REGEX.test(val),
		"Salary must be a valid non-negative integer",
	)
	.refine(
		(val) => parseSalaryValue(val) <= MAX_POSTGRES_INTEGER,
		`Salary cannot exceed ${MAX_POSTGRES_INTEGER}`,
	);

const optionalDocumentFileSchema = z
	.instanceof(File)
	.refine(
		(file) => file.size <= MAX_FILE_SIZE_BYTES,
		"File size exceeds 5 MB limit",
	)
	.refine(
		(file) =>
			ACCEPTED_FILE_EXTENSIONS.test(file.name) ||
			ACCEPTED_MIME_TYPES.has(file.type),
		"Only PDF and DOCX files are allowed",
	)
	.nullable()
	.optional();

export const applicationFormSchema = z
	.object({
		company: z
			.string()
			.trim()
			.min(1, "Company is required")
			.max(
				MAX_VARCHAR_LENGTH,
				`Company name cannot exceed ${MAX_VARCHAR_LENGTH} characters`,
			)
			.refine(
				noControlAsciiCharacter,
				"Control ASCII characters are not allowed",
			),

		jobTitle: z
			.string()
			.trim()
			.min(1, "Job title is required")
			.max(
				MAX_VARCHAR_LENGTH,
				`Job title cannot exceed ${MAX_VARCHAR_LENGTH} characters`,
			)
			.refine(
				noControlAsciiCharacter,
				"Control ASCII characters are not allowed",
			),

		employmentType: z.enum(EMPLOYMENT_TYPES, {
			message: "Invalid employment type",
		}),

		location: z
			.string()
			.trim()
			.max(
				MAX_VARCHAR_LENGTH,
				`Location cannot exceed ${MAX_VARCHAR_LENGTH} characters`,
			)
			.refine(
				noControlAsciiCharacter,
				"Control ASCII characters are not allowed",
			)
			.optional(),

		jobUrl: z
			.string()
			.trim()
			.pipe(
				z.union([
					z.literal(""),
					z
						.string()
						.url("Invalid job URL")
						.refine(
							(val) =>
								val.startsWith("http://") || val.startsWith("https://"),
							"Job URL must start with http:// or https://",
						),
				]),
			)
			.optional(),

		salaryMin: requiredSalarySchema,
		salaryMax: requiredSalarySchema,

		currency: z.enum(CURRENCIES, {
			message: "Invalid currency",
		}),

		status: z.enum(APPLICATION_STATUSES, {
			message: "Invalid application status",
		}),

		appliedDate: z
			.string()
			.trim()
			.min(1, "Applied date is required")
			.regex(DATE_REGEX, "Invalid date format (YYYY-MM-DD)"),

		deadline: z
			.string()
			.trim()
			.min(1, "Deadline is required")
			.regex(DATE_REGEX, "Invalid date format (YYYY-MM-DD)"),

		description: z
			.string()
			.trim()
			.max(
				MAX_DESCRIPTION_LENGTH,
				`Description cannot exceed ${MAX_DESCRIPTION_LENGTH} characters`,
			)
			.optional(),

		cv: optionalDocumentFileSchema,
		resume: optionalDocumentFileSchema,
	})
	.superRefine((data, ctx) => {
		if (
			INTEGER_SALARY_REGEX.test(data.salaryMin) &&
			INTEGER_SALARY_REGEX.test(data.salaryMax)
		) {
			if (parseSalaryValue(data.salaryMin) > parseSalaryValue(data.salaryMax)) {
				ctx.addIssue({
					code: "custom",
					path: ["salaryMax"],
					message: "Max salary must be greater than or equal to min salary",
				});
			}
		}

		if (
			DATE_REGEX.test(data.appliedDate) &&
			DATE_REGEX.test(data.deadline) &&
			data.deadline < data.appliedDate
		) {
			ctx.addIssue({
				code: "custom",
				path: ["deadline"],
				message: "Deadline must be on or after applied date",
			});
		}
	});

export type ApplicationFormInput = z.infer<typeof applicationFormSchema>;
