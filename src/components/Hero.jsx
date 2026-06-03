import React from "react";

function Hero() {
  return (
    <section className="w-full min-h-screen bg-gradient-to-r from-[var(--primary)] to-[#0A0AA8] flex items-center">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT - Content */}
          <div>
            <span className="inline-block bg-[var(--secondary)] text-black px-4 py-2 rounded-full font-semibold mb-6">
              Premium Tours & Travels
            </span>

            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Experience Luxury Travel
            </h1>

            <p className="text-lg text-gray-200 mb-8 leading-8">
              Discover unforgettable journeys with our premium fleet of vehicles and expert travel guides.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button className="bg-[var(--secondary)] text-black px-8 py-4 rounded-xl font-semibold hover:bg-[var(--secondary-hover)] transition transform hover:-translate-y-1">
                Explore Now
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-[var(--primary)] transition transform hover:-translate-y-1">
                Learn More
              </button>
            </div>
          </div>

          {/* RIGHT - Image */}
          <div className="hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop"
              alt="Premium Travel"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;