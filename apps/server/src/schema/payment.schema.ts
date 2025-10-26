import { z } from "zod";

export const CreatePaymentSchema = z.object({
	membershipId: z.string().uuid("Invalid membership ID"),
	paymentMethodId: z.string().uuid("Invalid payment method ID"),
	amount: z.number().positive("Amount must be positive"),
	status: z.enum(["paid", "pending", "failed"]).default("pending"),
	paymentDate: z.string().optional(),
});

export const UpdatePaymentSchema = z.object({
	status: z.enum(["paid", "pending", "failed"]).optional(),
	paymentDate: z.string().optional(),
});

export type CreatePaymentInput = z.infer<typeof CreatePaymentSchema>;
export type UpdatePaymentInput = z.infer<typeof UpdatePaymentSchema>;
