"use client";

import { useState } from "react";
import { shrinkImage, MAX_PHOTOS } from "@/lib/shrinkImage";
import { cleanTypes } from "@/lib/site";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const input = "mt-1 w-full rounded-lg border border-teal/30 bg-white px-3 py-2 focus:outline-2 focus:outline-teal";

export default function QuoteForm() {
  const [photos, setPhotos] = useState<File[]>([]);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function onPhotos(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []);
    setPhotos((prev) => [...prev, ...picked].slice(0, MAX_PHOTOS));
    e.target.value = "";
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ kind: "sending" });

    const data = new FormData(e.currentTarget);
    data.delete("photos");
    for (const file of photos) {
      data.append("photos", await shrinkImage(file));
    }

    try {
      const res = await fetch("/api/quote", { method: "POST", body: data });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? `Request failed (${res.status})`);
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong" });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="mt-10 rounded-2xl bg-aqua-light p-8 text-center">
        <p className="font-hand text-3xl">Thank you!</p>
        <p className="mt-2">We got your request and will reach out soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 space-y-5 rounded-2xl bg-white p-6 shadow-sm">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-semibold">Name
          <input name="name" required className={input} />
        </label>
        <label className="block font-semibold">Phone
          <input name="phone" type="tel" required className={input} />
        </label>
      </div>
      <label className="block font-semibold">Email
        <input name="email" type="email" required className={input} />
      </label>
      <label className="block font-semibold">Address
        <input name="address" required autoComplete="street-address" className={input} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-semibold">Square footage
          <input name="sqft" type="number" min={0} inputMode="numeric" className={input} />
        </label>
        <label className="block font-semibold">Type of clean
          <select name="service" className={input} defaultValue={cleanTypes[0]}>
            {cleanTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <label className="block font-semibold">Photos of rooms ({photos.length}/{MAX_PHOTOS})
        <input name="photos" type="file" accept="image/*" multiple onChange={onPhotos} className={`${input} file:mr-3 file:rounded-full file:border-0 file:bg-teal file:px-3 file:py-1 file:text-white`} />
      </label>
      {photos.length > 0 && (
        <ul className="flex flex-wrap gap-2 text-sm">
          {photos.map((p, i) => (
            <li key={i} className="flex items-center gap-2 rounded-full bg-aqua-light px-3 py-1">
              {p.name}
              <button type="button" aria-label={`Remove ${p.name}`} onClick={() => setPhotos(photos.filter((_, j) => j !== i))} className="text-pink font-bold">×</button>
            </li>
          ))}
        </ul>
      )}
      <label className="block font-semibold">Anything we should know?
        <textarea name="note" rows={4} className={input} placeholder="Pets, problem areas, preferred days..." />
      </label>
      {/* Honeypot: bots fill this, humans never see it */}
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {status.kind === "error" && <p className="text-pink font-semibold">{status.message}</p>}

      <button disabled={status.kind === "sending"} className="w-full rounded-full bg-teal py-3 text-lg font-bold text-white hover:bg-teal-dark disabled:opacity-60">
        {status.kind === "sending" ? "Sending..." : "Send my quote request"}
      </button>
    </form>
  );
}
