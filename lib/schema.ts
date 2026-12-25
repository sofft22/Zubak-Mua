import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const services = sqliteTable("services", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  basePrice: integer("base_price").notNull().default(0),
  priceLabel: text("price_label").notNull().default(""),
  note: text("note").default(""),
  options: text("options").default("[]"),
  addOns: text("add_ons").default("[]"),
  inStock: integer("in_stock").notNull().default(1),
  sortOrder: integer("sort_order").notNull().default(0),
  duration: integer("duration").notNull().default(120),
  blocksSlot: integer("blocks_slot").notNull().default(1),
});

export const bookings = sqliteTable("bookings", {
  id: text("id").primaryKey(),
  serviceId: text("service_id").notNull(),
  serviceName: text("service_name").notNull(),
  variant: text("variant").default(""),
  addOns: text("add_ons").default("[]"),
  total: integer("total").default(0),
  deposit: integer("deposit").default(0),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").default(""),
  date: text("date").notNull(),
  startTime: text("start_time").notNull(),
  endTime: text("end_time").default(""),
  location: text("location").default(""),
  notes: text("notes").default(""),
  status: text("status").notNull().default("Pending"),
  createdAt: text("created_at").notNull(),
});

export const weeklySchedule = sqliteTable("weekly_schedule", {
  id: integer("id").primaryKey(),
  isOpen: integer("is_open").notNull().default(1),
  startTime: text("start_time").notNull().default("09:00"),
  endTime: text("end_time").notNull().default("18:00"),
});

export const availabilityExceptions = sqliteTable("availability_exceptions", {
  id: text("id").primaryKey(),
  date: text("date").notNull(),
  isOpen: integer("is_open").notNull().default(0),
  startTime: text("start_time").default("09:00"),
  endTime: text("end_time").default("18:00"),
});
