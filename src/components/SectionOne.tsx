import Image from "next/image";

export default function SectionOne() {
  return (
    
    <section className="grid grid-cols-1 md:grid-cols-2 md:min-h-screen">
      
      
      <div className="relative h-[300px] sm:h-[400px] md:h-auto">
        <Image 
          src="/therapyforanx.jpg" 
          fill 
          className="object-cover" 
          alt="Therapy session details" 
        />
      </div>

      
      <div className="bg-[#d7d5dc] p-8 sm:p-12 md:p-24 flex flex-col justify-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl mb-6 font-serif leading-tight">
          Common concerns I help with
        </h2>

        
        <ul className="list-disc pl-6 space-y-4 text-lg sm:text-xl md:text-2xl text-gray-800">
          <li>Chronic anxiety or panic</li>
          <li>Difficulty sleeping</li>
          <li>Emotional overwhelm</li>
          <li>Perfectionism & burnout</li>
          <li>Lingering effects of trauma</li>
        </ul>
      </div>
      
    </section>
  );
}