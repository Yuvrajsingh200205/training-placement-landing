import React from "react";

const Hero = () => {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
          Transform Your Career With{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Industry-Ready Training
          </span>{" "}
          & Guaranteed Placement
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
          Get trained by experts, gain real-world skills, and secure your dream job with our placement assistance programs.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300">
            Start Free Trial
          </button>
          <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-300">
            Watch Demo
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {["100% Placement Assistance", "Industry-Certified Trainers", "Free Career Counseling"].map((badge, index) => (
            <div key={index} className="bg-blue-50 text-blue-700 px-6 py-2 rounded-full text-sm font-medium border border-blue-200">
              {badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
