import Image from "next/image";

export default function Footer() {
  return (
    <>
      {/* TOP FOOTER */}
      {/* Changed px-24 to px-6 for mobile, md:px-24 for PC */}
      <footer className="bg-[#fbf6ef] px-6 sm:px-12 md:px-24 pt-16 md:pt-24 pb-16 text-green-900">
        {/* Changed gap-20 to gap-12 for better mobile spacing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">

          {/* Left - Contact Info */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl mb-6 md:mb-8 font-serif">Dr. Maya Reynolds</h3>
            <p className="mb-1 text-sm md:text-base">123th Street 45 W</p>
            <p className="mb-4 text-sm md:text-base">Santa Monica, CA 90401</p>

            <div className="space-y-1">
              <p className="underline cursor-pointer break-all text-sm md:text-base">email@example.com</p>
              <p className="underline cursor-pointer text-sm md:text-base">(555) 555-5555</p>
            </div>
          </div>

          {/* Middle - Hours */}
          <div className="text-center">
            <h4 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Hours</h4>
            <p className="mb-1 text-sm md:text-base">Monday – Friday</p>
            <p className="text-sm md:text-base font-medium">10am – 6pm</p>
          </div>

          {/* Right - Navigation */}
          {/* Switched from text-right to text-center on mobile */}
          <div className="text-center md:text-right">
            <h4 className="text-lg md:text-xl font-semibold mb-4 md:mb-6">Find</h4>
            <nav className="flex flex-col gap-3 md:gap-3">
              <p className="underline cursor-pointer text-sm md:text-base">Home</p>
              <p className="underline cursor-pointer text-sm md:text-base">Contact</p>
              <p className="underline cursor-pointer text-sm md:text-base">Blog</p>
            </nav>
          </div>
        </div>
      </footer>

      {/* BOTTOM BAR */}
      {/* Reduced padding for mobile to save vertical space */}
      <div className="bg-[#e8e6e0] text-center px-6 md:px-24 py-8 md:py-10 text-xs md:text-sm text-green-900 border-t border-black/5">
        <div className="flex justify-center gap-x-6 gap-y-3 underline mb-6 flex-wrap leading-relaxed">
          <span className="cursor-pointer">Privacy & Cookies Policy</span>
          <span className="cursor-pointer">Good Faith Estimate</span>
          <span className="cursor-pointer">Website Terms & Conditions</span>
          <span className="cursor-pointer">Disclaimer</span>
        </div>

        <p className="mb-4 opacity-80">
          Website Template Credits: <span className="underline cursor-pointer">Go Bloom Creative</span>
        </p>

        <p className="font-medium">
          All Rights Reserved © Dr. Maya Reynolds, PsyD
        </p>
      </div>
    </>
  );
}