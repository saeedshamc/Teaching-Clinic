// Next.js App Router: app/api/patients/route.js
// Handles: GET /api/patients, POST /api/patients
import { patients, nextPatientId } from "../../../lib/store.js";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const search = searchParams.get("search");
  let result = [...patients.values()];
  if (status) result = result.filter(p => p.status === status);
  if (search) result = result.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.email.includes(search));
  const page = parseInt(searchParams.get("page") || "1");
  const perPage = Math.min(100, parseInt(searchParams.get("per_page") || "20"));
  const start = (page - 1) * perPage;
  return Response.json({
    data: result.slice(start, start + perPage),
    meta: { page, per_page: perPage, total: result.length }
  });
}

export async function POST(request) {
  let body;
  try { body = await request.json(); }
  catch { return Response.json({ error: "Invalid JSON" }, { status: 400 }); }
  if (!body.name) {
    return Response.json({
      type: "https://api.example.com/problems/validation",
      title: "Validation Failed", status: 422,
      errors: [{ field: "name", message: "required" }]
    }, { status: 422, headers: { "Content-Type": "application/problem+json" } });
  }
  const id = nextPatientId();
  const patient = { id, name: body.name, age: body.age || 0,
    email: body.email || "", status: "active" };
  patients.set(id, patient);
  return Response.json(patient, { status: 201 });
}
