import { Hono } from "hono";
import PaymentService from "../services/payment.service";
import MembershipService from "../services/membership.service";
import { ValidationMiddleware } from "../middleware/validation.middleware";
import { UpdatePaymentSchema } from "../schema/payment.schema";

export const router = new Hono();

/**
 * Get all payments for a membership
 * @api payments.list
 */
router.get("/memberships/:membershipId/payments", async (c) => {
	const membershipId = c.req.param("membershipId");
	
	const membership = await MembershipService.exist(membershipId);
	if (!membership) {
		return c.json(
			{
				success: false,
				message: "Membership not found",
			},
			404
		);
	}

	const result = await PaymentService.paginatedByMembership(membershipId);
	return c.json({
		success: true,
		data: result.items,
		count: result.count,
	});
});

/**
 * Get a payment by ID
 * @api payments.get
 */
router.get("/payments/:id", async (c) => {
	const id = c.req.param("id");
	
	const payment = await PaymentService.exist(id);
	
	if (!payment) {
		return c.json(
			{
				success: false,
				message: "Payment not found",
			},
			404
		);
	}

	return c.json({
		success: true,
		data: payment,
	});
});

/**
 * Update a payment (mainly for status updates)
 * @api payments.update
 */
router.patch(
	"/payments/:id",
	ValidationMiddleware(UpdatePaymentSchema),
	async (c) => {
		const id = c.req.param("id");
		const data = c.req.valid("json");
		
		const existingPayment = await PaymentService.exist(id);
		if (!existingPayment) {
			return c.json(
				{
					success: false,
					message: "Payment not found",
				},
				404
			);
		}
		
		const payment = await PaymentService.update(id, data);

		return c.json({
			success: true,
			data: payment,
			message: "Payment updated successfully",
		});
	}
);

/**
 * Delete a payment
 * @api payments.delete
 */
router.delete("/payments/:id", async (c) => {
	const id = c.req.param("id");
	
	const existingPayment = await PaymentService.exist(id);
	if (!existingPayment) {
		return c.json(
			{
				success: false,
				message: "Payment not found",
			},
			404
		);
	}
	
	const payment = await PaymentService.remove(id);

	return c.json({
		success: true,
		data: payment,
		message: "Payment deleted successfully",
	});
});
