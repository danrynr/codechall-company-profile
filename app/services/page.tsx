import Link from 'next/link';
import React from 'react';

const ServicesPage: React.FC = () => {
  return (
    <div className="bg-white text-gray-800">
      <div className="py-10 md:py-20 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Our Solutions</h1>
        <p className="text-lg md:text-xl text-gray-600">
          Integrated solutions to support the digitalization of your campus.
        </p>
      </div>

      {/* Services Section */}
      <section className="py-10">
        <div className="flex flex-wrap justify-center gap-8">
          {/* Service 1 */}
          <div className="bg-gray-100 p-8 rounded-lg shadow-lg w-full md:w-1/3">
            <h3 className="text-xl md:text-2xl font-bold mb-4">eCampuz Cloud</h3>
            <p>A subscription-based academic information system that is integrated, modular, and available for unlimited users.</p>
          </div>
          {/* Service 2 */}
          <div className="bg-gray-100 p-8 rounded-lg shadow-lg w-full md:w-1/3">
            <h3 className="text-xl md:text-2xl font-bold mb-4">e-Learning</h3>
            <p>A comprehensive online learning platform to support remote teaching and learning activities.</p>
          </div>
          {/* Service 3 */}
          <div className="bg-gray-100 p-8 rounded-lg shadow-lg w-full md:w-1/3">
            <h3 className="text-xl md:text-2xl font-bold mb-4">e-Admissions</h3>
            <p>An online new student admission system to streamline the registration and selection process.</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-10 md:py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 md:mb-12">Get a Custom Quote</h2>
        <p className="text-gray-600 mb-8">
          Our pricing is tailored to the specific needs of your institution. Contact us for a personalized quote.
        </p>
        <Link href="mailto:example@mail.com">
          <button className="bg-blue-600 text-white font-bold py-2 px-4 md:py-3 md:px-6 rounded-full hover:bg-blue-700 transition duration-300">
            Contact Us
          </button>
        </Link>
      </section>

      {/* Testimonials Section */}
      <section className="py-10 bg-gray-100 rounded-lg">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">What Our Clients Say</h2>
        </div>
        <div className="flex flex-wrap justify-center text-center">
          <div className="w-full md:w-1/2 p-4">
            <p className="italic">&quot;eCampuz has helped us to improve the efficiency and transparency of our academic services. The system is very helpful for students and lecturers&quot;</p>
            <p className="mt-4 font-bold">- Rector, Mercu Buana University</p>
          </div>
          <div className="w-full md:w-1/2 p-4">
            <p className="italic">&quot;With eCampuz, our academic data is more organized and accessible. The support team is also very responsive and helpful.&quot;</p>
            <p className="mt-4 font-bold">- Vice Rector for Academic Affairs, UPN &quot;Veteran&quot; Yogyakarta</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;