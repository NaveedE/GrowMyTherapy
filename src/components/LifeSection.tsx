import Image from "next/image";

export default function LifeSection() {
  return (
    <section className="grid md:grid-cols-2 min-h-screen border-t">
      <div className="bg-[#e8e6e0] p-24">
        <h2 className="text-5xl mb-6">You don’t have to stay stuck.</h2>

        <p>
           Many people I work with feel functional on the outside while quietly
  struggling with anxiety, tension, exhaustion, or overthinking. You may find
  yourself constantly on edge, replaying conversations in your mind, or having
  difficulty sleeping even when you’re physically tired. Others notice a sense
  of emotional disconnection, irritability, or a feeling of always bracing for
  something to go wrong. Over time, this can take a toll on your relationships,
  confidence, and overall sense of well-being. Therapy offers a space to slow
  down, understand what’s happening beneath the surface, and begin creating
  lasting change.
        </p>

        <button className="mt-10 border px-6 py-3">GET IN TOUCH →</button>
      </div>

      <div className="relative">
        <Image src="/therapy.jpeg" fill className="object-cover" alt="" />
      </div>
    </section>
  );
}
