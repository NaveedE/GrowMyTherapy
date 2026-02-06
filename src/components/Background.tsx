"use client";
import { useState } from "react";

const items = [
  { title: "Education", content: "PsyD in Clinical Psychology" },
  { title: "Approach", content: "CBT, EMDR, mindfulness, body-oriented therapy" },
  { title: "Focus", content: "Anxiety, trauma, burnout, perfectionism" },
];

export default function Background() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-[#e8e6e0] px-24 py-32">
      <h2 className="text-5xl mb-12 text-center">Professional Background</h2>

      <div className="max-w-3xl mx-auto">
        {items.map((item, i) => (
          <div key={i} className="border-t py-6">
            <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex justify-between">
              <span>{item.title}</span>
              <span>{open === i ? "−" : "+"}</span>
            </button>

            {open === i && <p className="mt-4">{item.content}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
