import { z } from "zod";

export const CreatePaymentMethodSchema = z.object({
	name: z.string().min(1, "Payment method name is required"),
	status: z.enum(["active", "inactive"]).default("active"),
});

export const UpdatePaymentMethodSchema = z.object({
	name: z.string().min(1, "Payment method name is required").optional(),
	status: z.enum(["active", "inactive"]).optional(),
});

export type CreatePaymentMethodInput = z.infer<typeof CreatePaymentMethodSchema>;
export type UpdatePaymentMethodInput = z.infer<typeof UpdatePaymentMethodSchema>;
