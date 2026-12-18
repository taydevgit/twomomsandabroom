import { Resend } from "resend";

// Receives the quote form and emails it (with photos attached) to the business.
// Env vars: see .env.example

const MAX_FILES = 8;
const MAX_TOTAL_BYTES = 4 * 1024 * 1024;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  const { RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL } = process.env;
  const dryRun = process.env.QUOTE_DRY_RUN === "1";
  if ((!RESEND_API_KEY && !dryRun) || !QUOTE_TO_EMAIL || !QUOTE_FROM_EMAIL) {
    console.error("[quote] missing env vars");
    return Response.json({ error: "Quote form isn't configured yet. Please call us instead." }, { status: 500 });
  }

  const form = await request.formData();
  const field = (k: string) => String(form.get(k) ?? "").trim();

  if (field("company")) return Response.json({ ok: true }); // honeypot tripped, pretend success

  const name = field("name");
  const email = field("email");
  const phone = field("phone");
  const address = field("address");
  if (!name || !email || !phone || !address) {
    return Response.json({ error: "Please fill in name, email, phone, and address." }, { status: 400 });
  }

  const files = form.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_FILES) {
    return Response.json({ error: `Please send ${MAX_FILES} photos or fewer.` }, { status: 400 });
  }
  const total = files.reduce((n, f) => n + f.size, 0);
  if (total > MAX_TOTAL_BYTES) {
    return Response.json({ error: "Photos are too large. Try fewer photos." }, { status: 413 });
  }

  const attachments = await Promise.all(
    files.map(async (f) => ({ filename: f.name, content: Buffer.from(await f.arrayBuffer()) })),
  );

  const rows: [string, string][] = [
    ["Name", name],
    ["Phone", phone],
    ["Email", email],
    ["Address", address],
    ["Square feet", field("sqft") || "-"],
    ["Service", field("service") || "-"],
    ["Note", field("note") || "-"],
    ["Photos", String(files.length)],
  ];
  const html = `<h2>New quote request</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  const message = {
    from: QUOTE_FROM_EMAIL,
    to: QUOTE_TO_EMAIL,
    replyTo: email,
    subject: `Quote request: ${name} (${field("service") || "cleaning"})`,
    html,
    attachments,
  };
  const summary = `to=${message.to} photos=${files.length} bytes=${total} subject="${message.subject}"`;

  // QUOTE_DRY_RUN=1: run the whole pipeline but don't call Resend. For local testing only.
  if (process.env.QUOTE_DRY_RUN === "1") {
    console.log(`[quote] DRY RUN, not sent: ${summary}`);
    return Response.json({ ok: true, dryRun: true });
  }

  try {
    const { data, error } = await new Resend(RESEND_API_KEY).emails.send(message);
    if (error) {
      console.error(`[quote] resend rejected: ${summary}`, error);
      return Response.json({ error: "Couldn't send right now. Please call us instead." }, { status: 502 });
    }
    console.log(`[quote] sent id=${data?.id} ${summary}`);
    return Response.json({ ok: true });
  } catch (err) {
    console.error(`[quote] resend threw: ${summary}`, err);
    return Response.json({ error: "Couldn't send right now. Please call us instead." }, { status: 502 });
  }
}
