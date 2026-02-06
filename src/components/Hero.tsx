import Image from "next/image";

export default function Hero() {
  return (
    // Added 'place-items-center' for better mobile centering and adjusted py for mobile
    <section className="min-h-screen bg-secondary grid grid-cols-1 md:grid-cols-2 items-center gap-10 px-6 sm:px-8 md:px-12 lg:px-20 py-16 md:py-12">
      
      {/* Image Container */}
      <div className="flex justify-center order-1 md:order-1">
        {/* Adjusted sizes slightly for better small-screen fit */}
        <div className="w-[240px] h-[240px] xs:w-[280px] xs:h-[280px] sm:w-[320px] sm:h-[320px] md:w-[360px] md:h-[360px] rounded-full overflow-hidden shadow-lg border-4 border-white/10">
          <Image 
            src="/maya2.png" 
            width={420} 
            height={600} 
            className="object-cover w-full h-full" 
            alt="Therapist Profile" 
            priority // Added priority for LCP optimization
          />
        </div>
      </div>

      {/* Text Content */}
      <div className="order-2 md:order-2 space-y-6 text-center md:text-left">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          Therapy for Anxiety, <br className="hidden sm:block" /> Trauma & Burnout
        </h1>
        
        <p className="text-base sm:text-lg text-gray-700 max-w-md mx-auto md:mx-0">
          Santa Monica & Telehealth across California
        </p>

        <button className="w-full sm:w-auto bg-accent text-white px-6 sm:px-8 md:px-10 py-3 rounded hover:opacity-90 transition-opacity font-semibold text-sm sm:text-base shadow-md">
          SCHEDULE CONSULT →
        </button>
      </div>
    </section>
  );
}