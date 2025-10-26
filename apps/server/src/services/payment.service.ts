import type { CreatePaymentInput, UpdatePaymentInput } from "../schema/payment.schema";
import { db } from "../db";
import { payments } from "../db/schema/gym";
import { eq, count } from "drizzle-orm";

const paginatedByMembership = async (membershipId: string) => {
	const items = await db
		.select()
		.from(payments)
		.where(eq(payments.membershipId, membershipId));
	
	const totalCount = await db
		.select({ count: count() })
		.from(payments)
		.where(eq(payments.membershipId, membershipId));
	
	return {
		items,
		count: totalCount[0].count,
	};
};

const exist = async (id: string) => {
	const result = await db.select().from(payments).where(eq(payments.id, id));
	return result[0] || null;
};

const create = async (data: CreatePaymentInput) => {
	const paymentData = {
		membershipId: data.membershipId,
		paymentMethodId: data.paymentMethodId,
		amount: data.amount.toString(),
		status: data.status || "pending" as const,
		paymentDate: data.paymentDate ? new Date(data.paymentDate) : new Date(),
	};
	
	const result = await db.insert(payments).values(paymentData).returning();
	return result[0];
};

const update = async (id: string, data: UpdatePaymentInput) => {
	const updateData: any = {};
	
	if (data.status) {
		updateData.status = data.status;
	}
	
	if (data.paymentDate) {
		updateData.paymentDate = new Date(data.paymentDate);
	}
	
	const result = await db
		.update(payments)
		.set(updateData)
		.where(eq(payments.id, id))
		.returning();
	
	return result[0] || null;
};

const remove = async (id: string) => {
	const result = await db
		.delete(payments)
		.where(eq(payments.id, id))
		.returning();
	
	return result[0] || null;
};

export default {
	paginatedByMembership,
	exist,
	create,
	update,
	remove,
};
