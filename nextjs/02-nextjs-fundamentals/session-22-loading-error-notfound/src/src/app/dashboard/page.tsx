// شبیه‌سازی slow data — loading.tsx این را پوشش می‌دهد
async function getData() {
  await new Promise(r => setTimeout(r, 2000));
  return "Dashboard data loaded";
}

export default async function Dashboard() {
  const data = await getData();
  return <h1>{data}</h1>;
}
