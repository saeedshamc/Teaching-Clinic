import { connection } from "next/server";

export default async function ExplicitDynamic() {
  await connection(); // صریحاً dynamic — حتی بدون dynamic API
  const random = Math.random();
  return <h1>Random: {random.toFixed(4)} — rendered at {new Date().toLocaleTimeString()}</h1>;
}
