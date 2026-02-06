"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Office() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-secondary px-24 py-32"
    >
      <h2 className="text-center mb-6">A Calm, Private Space</h2>

      <p className="text-center max-w-2xl mx-auto mb-16">
        Dr. Maya Reynolds offers in-person therapy from her Santa Monica office —
        a quiet, grounding environment designed to help you feel at ease from
        the moment you arrive. Telehealth sessions are also available for
        clients throughout California.
      </p>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Office Image 1 */}
        <div className="border border-primary p-4">
          <div className="relative h-[300px]">
            <Image
              src="/office1.jpeg"
              fill
              className="object-cover"
              alt=""
            />
          </div>

          <p className="mt-4 text-sm">
            A bright, uncluttered space with natural light and comfortable
            seating.
          </p>
        </div>

        {/* Office Image 2 */}
        <div className="border border-primary p-4">
          <div className="relative h-[300px]">
            <Image
              src="/office2.jpeg"
              fill
              className="object-cover"
              alt=""
            />
          </div>

          <p className="mt-4 text-sm">
            Designed to feel calm and supportive, helping clients settle in and
            feel grounded.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
