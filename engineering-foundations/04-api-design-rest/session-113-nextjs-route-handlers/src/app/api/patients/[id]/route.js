// Next.js App Router: app/api/patients/[id]/route.js
// Handles: GET/PUT/PATCH/DELETE /api/patients/:id
import { patients } from "../../../../lib/store.js";

export async function GET(request, { params }) {
  const id = parseInt(params.id);
  const patient = patients.get(id);
  if (!patient) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(patient);
}

export async function PATCH(request, { params }) {
  const id = parseInt(params.id);
  const patient = patients.get(id);
  if (!patient) return Response.json({ error: "Not found" }, { status: 404 });
  const body = await request.json();
  const updated = { ...patient, ...body, id };  // id immutable
  patients.set(id, updated);
  return Response.json(updated);
}

export async function DELETE(request, { params }) {
  const id = parseInt(params.id);
  if (!patients.has(id)) return new Response(null, { status: 404 });
  patients.delete(id);
  return new Response(null, { status: 204 });
}
