import { OptimizedPicture } from "@/components/ui/OptimizedMedia";

export default function CarWash() {
  const services = [
    { title: "Exterior Wash & Rinse", price: "KSh 300" },
    { title: "Full Wash + Interior Vacuum", price: "KSh 500" },
    { title: "Full Wash + Polish", price: "KSh 800" },
    { title: "Engine Wash (on request)", price: "KSh 400" },
  ];

  return (
    <section 
      id="carwash" 
      className="bg-[#1A1C22] lg:h-[75vh] min-h-[600px] flex items-center py-16 lg:py-0 px-6 lg:px-12 border-b border-white/10 select-none overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
        {/* Left Visual Container: Controlled heights inside the grid column */}
        <div className="lg:col-span-6 w-full h-[40vh] lg:h-[55vh] relative rounded-3xl overflow-hidden border border-white/10 bg-[#30333B] bg-gradient-to-br from-[#30333B] via-[#24272E] to-[#1A1C22] flex items-center justify-center p-8 group shadow-2xl">
          {/* Background Image */}
          <OptimizedPicture
            avifSrc="/images/carwash/clean-car.avif"
            webpSrc="/images/carwash/clean-car.webp"
            fallbackSrc="/images/carwash/clean-car.jpg"
            alt="Maritini Car Wash Service"
            eager={false}
            className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1C22] via-[#1A1C22]/60 to-transparent pointer-events-none" />

          {/* Centered Decorative Icon & Badge */}
          <div className="relative z-10 text-center flex flex-col items-center justify-center">
            <div className="w-20 h-20 rounded-full border border-[#D9823B]/40 flex items-center justify-center mb-6 bg-[#1A1C22]/80 backdrop-blur-sm">
              <svg
                className="w-10 h-10 text-[#D9823B]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.75a1.5 1.5 0 01-1.5-1.5V14.25m19.5 4.5a1.5 1.5 0 003 0m-3 0a1.5 1.5 0 013 0m-3 0h-6m9 0h1.5A1.5 1.5 0 0022 17.25V14.25m-19.5 0l1.406-4.218A2.25 2.25 0 015.76 8.25h12.48a2.25 2.25 0 012.104 1.532L21.75 14.25m-19.5 0h19.5"
                />
              </svg>
            </div>
            <h3 className="font-serif italic text-3xl text-[#F5F5F0] mb-2">
              Sparkling clean.
            </h3>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#A7A9AD] font-medium">
              WHILE YOU RELAX INSIDE
            </span>
          </div>
        </div>

        {/* Right Details Column */}
        <div className="lg:col-span-6 text-left flex flex-col justify-center">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-2">
            CAR WASH
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#F5F5F0] leading-tight mb-4">
            Drop your keys. <br />
            <span className="italic font-normal text-[#F5F5F0]">We've got You.</span>
          </h2>
          <p className="text-[#A7A9AD] text-xs md:text-sm leading-relaxed mb-6 font-light">
            Leave your car with us while you eat, drink, or relax in the garden. Our car wash service gives your vehicle a proper clean, inside and out, while you enjoy the garden and lounge.
          </p>

          {/* Pricing Table */}
          <div className="divide-y divide-white/10 border-y border-white/10 mb-6">
            {services.map((item, idx) => (
              <div key={idx} className="py-3 flex justify-between items-center">
                <span className="text-xs md:text-sm font-sans text-[#F5F5F0]">
                  {item.title}
                </span>
                <span className="text-xs md:text-sm font-serif text-[#D9823B] font-semibold">
                  {item.price}
                </span>
              </div>
            ))}
          </div>

          <span className="text-[10px] uppercase tracking-[0.2em] text-[#A7A9AD] font-medium block">
            AVAILABLE DAILY · NO APPOINTMENT NEEDED
          </span>
        </div>
      </div>
    </section>
  );
}
