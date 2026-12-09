// جلسه ۹ — Practical: CSV Processor با Streams
// اجرا: node src/csv-processor.js

import fs from "fs";
import readline from "readline";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const demoDir = path.join(__dirname, "csv-demo");

console.log("=== CSV Processor Demo ===\n");

// ساخت CSV تست
if (!fs.existsSync(demoDir)) {
  fs.mkdirSync(demoDir, { recursive: true });
}

const csvFile = path.join(demoDir, "users.csv");
const csvContent = `id,name,email,age,city
1,Ali,ali@example.com,30,Tehran
2,Sara,sara@example.com,25,Isfahan
3,Reza,reza@example.com,35,Shiraz
4,Maryam,maryam@example.com,28,Tabriz
5,Ahmad,ahmad@example.com,32,Ahvaz
`;

fs.writeFileSync(csvFile, csvContent);
console.log(`Created CSV file: ${csvFile}`);

// پردازش CSV با streams
async function processCSV(filePath) {
  const fileStream = fs.createReadStream(filePath, { encoding: "utf8" });
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity,
  });

  let headers = null;
  const users = [];
  let count = 0;

  for await (const line of rl) {
    if (!line.trim()) continue;

    const values = line.split(",");

    if (!headers) {
      headers = values.map((h) => h.trim());
      continue;
    }

    const user = {};
    headers.forEach((header, index) => {
      user[header] = values[index]?.trim();
    });

    // تبدیل age به number
    if (user.age) {
      user.age = parseInt(user.age, 10);
    }

    users.push(user);
    count++;
  }

  console.log(`\nProcessed ${count} rows`);
  console.log(`Headers: ${headers.join(", ")}`);

  return users;
}

// تحلیل داده
function analyzeUsers(users) {
  console.log("\n--- Analysis ---");

  // میانگین سن
  const ages = users.map((u) => u.age).filter((a) => !isNaN(a));
  const avgAge = ages.reduce((a, b) => a + b, 0) / ages.length;
  console.log(`Average age: ${avgAge.toFixed(1)}`);

  // کاربران بر اساس شهر
  const byCity = {};
  users.forEach((u) => {
    byCity[u.city] = (byCity[u.city] || 0) + 1;
  });
  console.log("\nUsers by city:");
  Object.entries(byCity).forEach(([city, count]) => {
    console.log(`  ${city}: ${count}`);
  });

  // کاربران بالای 30 سال
  const over30 = users.filter((u) => u.age > 30);
  console.log(`\nUsers over 30: ${over30.length}`);
  over30.forEach((u) => console.log(`  ${u.name} (${u.age})`));

  // خروجی JSON
  const jsonOutput = path.join(demoDir, "users.json");
  fs.writeFileSync(jsonOutput, JSON.stringify(users, null, 2));
  console.log(`\nJSON output: ${jsonOutput}`);
}

async function main() {
  const users = await processCSV(csvFile);
  analyzeUsers(users);

  // نمایش چند کاربر
  console.log("\n--- Sample users ---");
  users.slice(0, 3).forEach((u) => {
    console.log(`  ${u.id}: ${u.name} — ${u.email} (${u.age}, ${u.city})`);
  });

  // cleanup
  setTimeout(() => {
    fs.rmSync(demoDir, { recursive: true, force: true });
    console.log("\nCleaned up");
    console.log("SESSION-09-CSV-OK");
  }, 500);
}

main();
