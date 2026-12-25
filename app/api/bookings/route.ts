import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { bookings, availabilityExceptions, weeklySchedule } from "@/lib/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date");
    const db = getDb();

    if (date) {
      const dayBookings = await db
        .select()
        .from(bookings)
        .where(eq(bookings.date, date));
      const dayException = await db
        .select()
        .from(availabilityExceptions)
        .where(eq(availabilityExceptions.date, date));
      const schedule = await db.select().from(weeklySchedule);

      return NextResponse.json({
        bookings: dayBookings,
        exception: dayException.length > 0 ? dayException[0] : null,
        weeklySchedule: schedule,
      });
    }

    const allBookings = await db.select().from(bookings);
    return NextResponse.json(allBookings);
  } catch (error: any) {
    console.error("GET BOOKINGS ERROR:", error.message);
    return NextResponse.json({ bookings: [], exception: null, weeklySchedule: [] });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("BOOKING POST BODY:", body);
    const db = getDb();

    await db.insert(bookings).values({
      id: `bkg-${Date.now()}`,
      serviceId: String(body.serviceId || ""),
      serviceName: String(body.serviceName || ""),
      variant: String(body.variant || ""),
      addOns:
        typeof body.addOns === "string"
          ? body.addOns
          : JSON.stringify(body.addOns || []),
      total: Number(body.total) || 0,
      deposit: Number(body.deposit) || 0,
      customerName: String(body.customerName || body.name || ""),
      phone: String(body.phone || ""),
      email: String(body.email || ""),
      date: String(body.date || ""),
      startTime: String(body.startTime || body.time || ""),
      endTime: String(body.endTime || ""),
      location: String(body.location || ""),
      notes: String(body.notes || ""),
      status: "Pending",
      createdAt: new Date().toISOString(),
    });

    console.log("BOOKING SAVED SUCCESSFULLY");
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("DATABASE SAVE ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const db = getDb();

    await db
      .update(bookings)
      .set({ status: body.status })
      .where(eq(bookings.id, body.id));

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("PUT BOOKING ERROR:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });

    const db = getDb();
    await db.delete(bookings).where(eq(bookings.id, id));
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("DELETE BOOKING ERROR:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
