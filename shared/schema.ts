import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, decimal, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Driver Schema
export const drivers = pgTable("drivers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  email: text("email").notNull().unique(),
  phoneNumber: text("phone_number").notNull(),
  password: text("password").notNull(),
  country: text("country"),
  idCardNumber: text("id_card_number"),
  address: text("address"),
  workingHours: text("working_hours"),
  bankName: text("bank_name"),
  accountHolderName: text("account_holder_name"),
  accountNumber: text("account_number"),
  preferredPaymentMethod: text("preferred_payment_method"),
  secondaryContactNumber: text("secondary_contact_number"),
  isEmailVerified: boolean("is_email_verified").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Order Schema
export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderNumber: text("order_number").notNull(),
  driverId: varchar("driver_id").references(() => drivers.id),
  customerName: text("customer_name").notNull(),
  customerLocation: text("customer_location").notNull(),
  pickupLocation: text("pickup_location").notNull(),
  dropoffLocation: text("dropoff_location").notNull(),
  orderType: text("order_type").notNull(),
  status: text("status").notNull().default("pending"), // pending, active, completed, canceled
  deliveryTime: text("delivery_time"),
  orderDate: text("order_date").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Transaction Schema
export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  driverId: varchar("driver_id").references(() => drivers.id),
  type: text("type").notNull(), // withdrawal, cash_received
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull(), // completed, confirmed, pending
  date: text("date").notNull(),
  time: text("time").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Wallet Schema
export const wallets = pgTable("wallets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  driverId: varchar("driver_id").references(() => drivers.id).unique(),
  balance: decimal("balance", { precision: 10, scale: 2 }).notNull().default("0"),
  cardNumber: text("card_number"),
  bankName: text("bank_name"),
  expiryDate: text("expiry_date"),
  cvv: text("cvv"),
});

// Insert Schemas
export const insertDriverSchema = createInsertSchema(drivers).omit({
  id: true,
  isEmailVerified: true,
  createdAt: true,
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  createdAt: true,
});

export const insertWalletSchema = createInsertSchema(wallets).omit({
  id: true,
});

// Registration Step Schemas
export const registrationStep1Schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phoneNumber: z.string().min(10, "Phone number must be at least 10 digits"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const registrationStep2Schema = z.object({
  country: z.string().min(2, "Country is required"),
  idCardNumber: z.string().min(5, "ID Card number is required"),
  address: z.string().min(5, "Address is required"),
  workingHours: z.string().min(1, "Working hours are required"),
  bankName: z.string().min(2, "Bank name is required"),
  accountHolderName: z.string().min(2, "Account holder name is required"),
  accountNumber: z.string().min(5, "Account number is required"),
  preferredPaymentMethod: z.string().min(2, "Payment method is required"),
  secondaryContactNumber: z.string().optional(),
});

export const loginSchema = z.object({
  emailOrPhone: z.string().min(1, "Email or phone number is required"),
  password: z.string().min(1, "Password is required"),
});

export const emailVerificationSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const otpVerificationSchema = z.object({
  code: z.string().length(4, "Code must be 4 digits"),
});

// Admin Country Options Schemas
export const optionBankSchema = z.object({
  name: z.string().min(2, "Bank name is required"),
});

export const optionWorkingHourSchema = z.object({
  value: z.string().min(2, "Working hour is required"),
});

export const countryQuerySchema = z.object({
  country: z.string().min(2, "Country is required"),
});

// Types
export type Driver = typeof drivers.$inferSelect;
export type InsertDriver = z.infer<typeof insertDriverSchema>;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Wallet = typeof wallets.$inferSelect;
export type InsertWallet = z.infer<typeof insertWalletSchema>;
export type RegistrationStep1 = z.infer<typeof registrationStep1Schema>;
export type RegistrationStep2 = z.infer<typeof registrationStep2Schema>;
export type LoginData = z.infer<typeof loginSchema>;
export type EmailVerification = z.infer<typeof emailVerificationSchema>;
export type OtpVerification = z.infer<typeof otpVerificationSchema>;
export type OptionBank = z.infer<typeof optionBankSchema>;
export type OptionWorkingHour = z.infer<typeof optionWorkingHourSchema>;
