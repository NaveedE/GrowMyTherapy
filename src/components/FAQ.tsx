"use client";
import { useState } from "react";

const faqs = [
  { q: "Do you offer telehealth?", a: "Yes — secure telehealth is available for clients across California." },
  { q: "Do you work with trauma?", a: "Yes, I specialize in trauma using EMDR and body-based approaches." },
  { q: "Where is your office located?", a: "123th Street 45 W, Santa Monica, CA 90401." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-[#fbf6ef] px-24 py-32">
      <h2 className="text-5xl mb-12">FAQs</h2>

      {faqs.map((f, i) => (
        <div key={i} className="border-t py-6">
          <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex justify-between">
            <span>{f.q}</span>
            <span>{open === i ? "−" : "+"}</span>
          </button>

          {open === i && <p className="mt-4">{f.a}</p>}
        </div>
      ))}
    </section>
  );
}
