import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);

    const branch = searchParams.get("branch");
    const status = searchParams.get("status");
let query = "SELECT branch_id, status_id, SUM(count) AS count FROM delivery_orders_count WHERE 1=1 ";
let params = [];

if (branch) {
  query += " AND branch_id = ? ";
  params.push(branch);
}

if (status) {
  query += " AND status_id = ? ";
  params.push(status);
}

query += " GROUP BY branch_id, status_id";

   
    const [rows] = await db.query(query, params);

    return NextResponse.json(rows);

  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
