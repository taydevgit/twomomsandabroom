// Smoke test for the quote endpoint. Sends a realistic request (2 photos) and prints the result.
//   node scripts/test-quote.mjs                      -> http://localhost:3000
//   node scripts/test-quote.mjs https://your-site.vercel.app
// Exits non-zero on failure. Check the inbox (or the server log in dry-run mode) afterwards.

import { readFile } from "node:fs/promises";

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const form = new FormData();
form.set("name", "TEST - quote form check");
form.set("phone", "555-555-5555");
form.set("email", "test@example.com");
form.set("address", "123 Test St, Anytown, TX");
form.set("sqft", "1800");
form.set("service", "Deep cleans");
form.set("note", "Automated test from scripts/test-quote.mjs - ignore.");
for (const name of ["kitchen-before.jpg", "bathroom-before.jpg"]) {
  const bytes = await readFile(new URL(`../public/services/${name}`, import.meta.url));
  form.append("photos", new Blob([bytes], { type: "image/jpeg" }), name);
}

const res = await fetch(`${base}/api/quote`, { method: "POST", body: form });
const body = await res.text();
console.log(`POST ${base}/api/quote -> ${res.status}\n${body}`);
process.exit(res.ok ? 0 : 1);
