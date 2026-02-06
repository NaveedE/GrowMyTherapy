"use client";
import { motion } from "framer-motion";

const steps = [
  {
    title: "Start Where You Are",
    text:
      "We begin by understanding what’s bringing you in right now—your symptoms, stressors, and goals. Sessions move at a pace that feels safe and supportive.",
  },
  {
    title: "Understand the Patterns",
    text:
      "Together we explore how anxiety, trauma, or burnout show up in both your thoughts and body. This creates insight and opens space for meaningful change.",
  },
  {
    title: "Heal & Build Skills",
    text:
      "Using approaches like CBT, EMDR, mindfulness, and body-based techniques, we work toward relief, regulation, and sustainable tools for daily life.",
  },
];

export default function Process() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-secondary py-32 px-24"
    >
      <h2 className="text-center mb-16">How Therapy Works</h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
        {steps.map((step, i) => (
          <div key={i} className="border border-primary p-10">
            <h3 className="mb-4">{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
