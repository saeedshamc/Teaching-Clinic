// Next.js App Router: app/api/appointments/route.js
import { appointments } from "../../../lib/store.js";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  let result = appointments;
  if (status) result = result.filter(a => a.status === status);
  return Response.json(result);
}

export async function POST(request) {
  const body = await request.json();
  if (!body.patient_id || !body.doctor_name || !body.scheduled_at) {
    return Response.json({ error: "Missing required fields" }, { status: 422 });
  }
  const appt = { id: appointments.length + 1, ...body, status: "scheduled" };
  appointments.push(appt);
  return Response.json(appt, { status: 201 });
}
