import type { CreatePaymentMethodInput, UpdatePaymentMethodInput } from "../schema/paymentMethod.schema";
import { db } from "../db";
import { paymentMethods } from "../db/schema/gym";
import { eq, count } from "drizzle-orm";

const paginatedByGym = async (gymId: string) => {
	const items = await db
		.select()
		.from(paymentMethods)
		.where(eq(paymentMethods.gymId, gymId));
	
	const totalCount = await db
		.select({ count: count() })
		.from(paymentMethods)
		.where(eq(paymentMethods.gymId, gymId));
	
	return {
		items,
		count: totalCount[0].count,
	};
};

const exist = async (id: string) => {
	const result = await db.select().from(paymentMethods).where(eq(paymentMethods.id, id));
	return result[0] || null;
};

const create = async (gymId: string, data: CreatePaymentMethodInput) => {
	const paymentMethodData = {
		...data,
		gymId,
	};
	
	const result = await db.insert(paymentMethods).values(paymentMethodData).returning();
	return result[0];
};

const update = async (id: string, data: UpdatePaymentMethodInput) => {
	const result = await db
		.update(paymentMethods)
		.set(data)
		.where(eq(paymentMethods.id, id))
		.returning();
	
	return result[0] || null;
};

const remove = async (id: string) => {
	const result = await db
		.delete(paymentMethods)
		.where(eq(paymentMethods.id, id))
		.returning();
	
	return result[0] || null;
};

export default {
	paginatedByGym,
	exist,
	create,
	update,
	remove,
};
