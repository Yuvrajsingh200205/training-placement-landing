import React from "react";

const Testimonials = () => {
  const testimonials = [
    { name: "Priya Sharma", company: "TCS", package: "₹8 LPA", quote: "SuhTech's training program was comprehensive and industry-focused. The placement assistance helped me secure my dream job." },
    { name: "Rahul Kumar", company: "Infosys", package: "₹7.5 LPA", quote: "The mentorship and practical training approach made all the difference in my career journey." },
    { name: "Anjali Patel", company: "Wipro", package: "₹9 LPA", quote: "From skill development to interview preparation, SuhTech supported me throughout my placement journey." },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Success Stories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Hear from our students who have successfully transitioned into their dream careers.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-xl">
              <div className="mb-4">
                <div className="flex text-yellow-400 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>⭐</span>
                  ))}
                </div>
                <p className="text-gray-600 italic">"{testimonial.quote}"</p>
              </div>
              <div className="border-t pt-4">
                <div className="font-semibold text-gray-900">{testimonial.name}</div>
                <div className="text-sm text-gray-600">{testimonial.company} • {testimonial.package}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
