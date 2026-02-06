import Image from "next/image";

export default function About() {
  return (
    // Changed px-24 to responsive px-6 (mobile) and md:px-24 (PC)
    // Changed py-32 to responsive py-16 (mobile) and md:py-32 (PC)
    <section className="bg-[#e8e6e0] min-h-screen grid grid-cols-1 md:grid-cols-2 px-6 sm:px-12 md:px-24 py-16 md:py-32 items-center gap-16 md:gap-0">
      
      <div className="text-center md:text-left order-2 md:order-1">
        <h2 className="text-4xl md:text-5xl mb-6">Hi, I’m Dr. Maya Reynolds.</h2>

        <p className="max-w-md mb-10 mx-auto md:mx-0 text-gray-800 leading-relaxed">
          I’m a licensed clinical psychologist based in Santa Monica, California.
          I work with adults experiencing anxiety, trauma, and burnout—especially
          those who appear high-functioning while feeling overwhelmed internally.
        </p>

        <button className="border border-black px-10 py-3 hover:bg-black hover:text-white transition-colors">
          LET’S CHAT →
        </button>
      </div>

      <div className="relative flex justify-center md:justify-end order-1 md:order-2">
        {/* Main Image: Scaled down for mobile using max-w */}
        <div className="w-full max-w-[300px] md:w-[420px] h-[400px] md:h-[560px] rounded-t-full overflow-hidden shadow-sm">
          <Image src="/drmaya2.png" fill className="object-cover" alt="Dr. Maya Reynolds" />
        </div>

        {/* Secondary Circle Image: Hidden on very small screens, or scaled down */}
        <div className="absolute -bottom-8 -right-4 md:-bottom-16 md:right-[-60px] w-[140px] h-[140px] md:w-[220px] md:h-[220px] rounded-full overflow-hidden border-4 md:border-8 border-[#e8e6e0] shadow-lg">
          <Image src="/counseling.jpg" fill className="object-cover" alt="Counseling session" />
        </div>
      </div>
      
    </section>
  );
}