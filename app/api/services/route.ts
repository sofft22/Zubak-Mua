import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { services } from "@/lib/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getDb();
    const rows = await db.select().from(services);
    return NextResponse.json(rows || []);
  } catch (err: any) {
    console.error("GET SERVICES ERROR:", err.message);
    return NextResponse.json([]);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const db = getDb();

    const id = body.id || `svc-${Date.now()}`;
    const numericBase = Number(body.basePrice) || 0;
    const priceLabel =
      body.priceLabel ||
      (numericBase > 0 ? `₦${numericBase.toLocaleString()}` : "On request");

    const isTraining = body.category === "Training";

    const values = {
      id,
      title: body.title,
      category: body.category,
      basePrice: numericBase,
      priceLabel,
      note: body.note || "",
      options:
        typeof body.options === "string"
          ? body.options
          : JSON.stringify(body.options || []),
      addOns:
        typeof body.addOns === "string"
          ? body.addOns
          : JSON.stringify(body.addOns || []),
      inStock: body.inStock ?? 1,
      sortOrder: Number(body.sortOrder) || 0,
      duration: isTraining ? 0 : Number(body.duration) || 120,
      blocksSlot: isTraining ? 0 : body.blocksSlot === 0 ? 0 : 1,
    };

    const existing = await db.select().from(services).where(eq(services.id, id));

    if (existing.length > 0) {
      await db.update(services).set(values).where(eq(services.id, id));
    } else {
      await db.insert(services).values(values);
    }

    return NextResponse.json({ success: true, id });
  } catch (err: any) {
    console.error("POST SERVICE ERROR:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });

    const db = getDb();
    await db.delete(services).where(eq(services.id, id));
    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("DELETE SERVICE ERROR:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
