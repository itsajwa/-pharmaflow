'use server';

import { db } from '@/db';
import { medicines, sales, purchases, suppliers, customers } from '@/db/schema';
import { eq, desc, lt, and, sql, gte } from 'drizzle-orm';
import { DashboardStats, Medicine } from './types';
import { addDays } from 'date-fns';

export async function getDashboardStats(): Promise<DashboardStats> {
  const today = new Date();
  const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  const [totalMeds] = await db.select({ count: sql<number>`count(*)` }).from(medicines);
  const [lowStock] = await db.select({ count: sql<number>`count(*)` }).from(medicines).where(lt(medicines.quantity, 10));
  
  const [expiring] = await db.select({ count: sql<number>`count(*)` }).from(medicines).where(
    and(
      gte(medicines.expiryDate, today),
      lt(medicines.expiryDate, addDays(today, 30))
    )
  );

  const [expired] = await db.select({ count: sql<number>`count(*)` }).from(medicines).where(
    lt(medicines.expiryDate, today)
  );

  const [todays] = await db.select({ sum: sql<number>`coalesce(sum(grand_total), 0)` }).from(sales).where(
    gte(sales.createdAt, startOfDay)
  );

  const [monthly] = await db.select({ sum: sql<number>`coalesce(sum(grand_total), 0)` }).from(sales).where(
    gte(sales.createdAt, startOfMonth)
  );

  // Simple profit calculation (mock for demo)
  const totalProfit = Math.round(monthly.sum * 0.25);

  const inventoryValueResult = await db.select({ 
    value: sql<number>`coalesce(sum(quantity * purchase_price), 0)` 
  }).from(medicines);
  const totalInventoryValue = Math.round(Number(inventoryValueResult[0]?.value || 0));

  return {
    totalMedicines: totalMeds.count || 0,
    totalInventoryValue,
    todaysSales: Number(todays.sum || 0),
    monthlySales: Number(monthly.sum || 0),
    lowStockCount: lowStock.count || 0,
    expiringSoonCount: expiring.count || 0,
    expiredCount: expired.count || 0,
    totalProfit,
  };
}

export async function getRecentSales(limit = 5) {
  return await db.select()
    .from(sales)
    .orderBy(desc(sales.createdAt))
    .limit(limit);
}

export async function getLowStockMedicines(limit = 8) {
  return await db.select()
    .from(medicines)
    .where(lt(medicines.quantity, 15))
    .orderBy(medicines.quantity)
    .limit(limit);
}

export async function getAllMedicines() {
  return await db.select().from(medicines).orderBy(desc(medicines.createdAt));
}

export async function getMedicineByBarcode(barcode: string) {
  const results = await db.select().from(medicines).where(eq(medicines.barcode, barcode));
  return results[0] || null;
}

export async function createSale(saleData: any) {
  const [newSale] = await db.insert(sales).values({
    ...saleData,
    items: saleData.items,
  }).returning();
  return newSale;
}

export async function updateMedicineStock(medicineId: number, newQuantity: number) {
  await db.update(medicines)
    .set({ 
      quantity: newQuantity,
      updatedAt: new Date()
    })
    .where(eq(medicines.id, medicineId));
}

export async function getAllSuppliers() {
  return await db.select().from(suppliers);
}

export async function getAllCustomers() {
  return await db.select().from(customers);
}
