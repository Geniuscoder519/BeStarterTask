import { Hono } from "hono";
import PaymentMethodService from "../services/paymentMethod.service";
import GymService from "../services/gym.service";
import { ValidationMiddleware } from "../middleware/validation.middleware";
import { CreatePaymentMethodSchema, UpdatePaymentMethodSchema } from "../schema/paymentMethod.schema";

export const router = new Hono();

/**
 * Get all payment methods for a gym
 * @api paymentMethods.list
 */
router.get("/:gymId/payment-methods", async (c) => {
	const gymId = c.req.param("gymId");
	
	const gym = await GymService.exist(gymId);
	if (!gym) {
		return c.json(
			{
				success: false,
				message: "Gym not found",
			},
			404
		);
	}

	const result = await PaymentMethodService.paginatedByGym(gymId);
	return c.json({
		success: true,
		data: result.items,
		count: result.count,
	});
});

/**
 * Get a payment method by ID
 * @api paymentMethods.get
 */
router.get("/payment-methods/:id", async (c) => {
	const id = c.req.param("id");
	
	const paymentMethod = await PaymentMethodService.exist(id);
	
	if (!paymentMethod) {
		return c.json(
			{
				success: false,
				message: "Payment method not found",
			},
			404
		);
	}

	return c.json({
		success: true,
		data: paymentMethod,
	});
});

/**
 * Create a new payment method
 * @api paymentMethods.create
 */
router.post(
	"/:gymId/payment-methods",
	ValidationMiddleware(CreatePaymentMethodSchema),
	async (c) => {
		const gymId = c.req.param("gymId");
		const data = c.req.valid("json");
		
		const gym = await GymService.exist(gymId);
		if (!gym) {
			return c.json(
				{
					success: false,
					message: "Gym not found",
				},
				404
			);
		}

		const paymentMethod = await PaymentMethodService.create(gymId, data);

		return c.json(
			{
				success: true,
				data: paymentMethod,
				message: "Payment method created successfully",
			},
			201
		);
	}
);

/**
 * Update a payment method
 * @api paymentMethods.update
 */
router.patch(
	"/payment-methods/:id",
	ValidationMiddleware(UpdatePaymentMethodSchema),
	async (c) => {
		const id = c.req.param("id");
		const data = c.req.valid("json");
		
		const existingPaymentMethod = await PaymentMethodService.exist(id);
		if (!existingPaymentMethod) {
			return c.json(
				{
					success: false,
					message: "Payment method not found",
				},
				404
			);
		}
		
		const paymentMethod = await PaymentMethodService.update(id, data);

		return c.json({
			success: true,
			data: paymentMethod,
			message: "Payment method updated successfully",
		});
	}
);

/**
 * Delete a payment method
 * @api paymentMethods.delete
 */
router.delete("/payment-methods/:id", async (c) => {
	const id = c.req.param("id");
	
	const existingPaymentMethod = await PaymentMethodService.exist(id);
	if (!existingPaymentMethod) {
		return c.json(
			{
				success: false,
				message: "Payment method not found",
			},
			404
		);
	}
	
	const paymentMethod = await PaymentMethodService.remove(id);

	return c.json({
		success: true,
		data: paymentMethod,
		message: "Payment method deleted successfully",
	});
});
