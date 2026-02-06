"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const items = [
  {
    title: "Anxiety & Panic",
    text:
      "Support for chronic worry, overthinking, physical tension, and panic symptoms. Together, we work on calming the nervous system and building tools to feel more grounded and present.",
    img: "/anxietyandpanic.jpeg",
  },
  {
    title: "Trauma & EMDR",
    text:
      "Trauma-informed therapy for both single-incident and long-standing experiences. I integrate EMDR and body-based approaches to help process difficult memories safely and at your pace.",
    img: "/trauma.jpeg",
  },
  {
    title: "Burnout & High Achievers",
    text:
      "Therapy for professionals and high-achieving adults experiencing exhaustion, perfectionism, or chronic stress. Sessions focus on sustainable ways of living and reconnecting with yourself.",
    img: "/burnout.jpg",
  },
];

export default function Specialties() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-secondary py-24"
    >
      <h2 className="text-center mb-16 text-primary">
        Areas of Focus
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 px-10">
        {items.map((item) => (
          <div
            key={item.title}
            className="border border-primary p-10 text-primary flex flex-col"
          >
            <h3 className="mb-4">{item.title}</h3>

            <p className="mb-10 leading-relaxed">
              {item.text}
            </p>

            <div className="mt-auto flex justify-center">
              <div className="w-[260px] h-[260px] rounded-full overflow-hidden">
                <Image
                  src={item.img}
                  width={260}
                  height={260}
                  className="w-full h-full object-cover"
                  alt=""
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
