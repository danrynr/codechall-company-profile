import React from 'react';
import Link from 'next/link';

const HomePage: React.FC = () => {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section */}
      <section
        className="text-center py-10 md:py-20 bg-gray-100"
        style={{
          backgroundImage: "url('./img/Google-Classroom.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="bg-opacity-50 py-10 md:py-20">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            Empowering Education Through Technology
          </h1>
          <p className="text-lg md:text-xl text-white mb-8">
            Providing innovative and integrated solutions for academic management.
          </p>
          <Link href="/services">
            <button className="bg-blue-600 text-white font-bold py-2 px-4 md:py-3 md:px-6 rounded-full hover:bg-blue-700 transition duration-300" >
              Discover Our Solutions
            </button>
          </Link>
        </div>
      </section>

      {/* Company Overview Section */}
      <section className="py-10 md:py-20">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">About eCampuz</h2>
          <p className="text-gray-600 mt-4">
            eCampuz is the #1 academic information system in Indonesia, dedicated to helping educational institutions go digital.
          </p>
        </div>
        <div className="flex flex-wrap justify-center text-center">
          <div className="w-full md:w-1/3 p-4">
            <h3 className="text-xl md:text-2xl font-bold mb-2">Our Mission</h3>
            <p>To be a reliable partner for universities in managing academic administration through integrated and user-friendly technology.</p>
          </div>
          <div className="w-full md:w-1/3 p-4">
            <h3 className="text-xl md:text-2xl font-bold mb-2">Our Vision</h3>
            <p>To create a modern, efficient, and effective educational ecosystem in Indonesia.</p>
          </div>
          <div className="w-full md:w-1/3 p-4">
            <h3 className="text-xl md:text-2xl font-bold mb-2">Our Services</h3>
            <p>From student admission to alumni management, we provide a comprehensive suite of cloud-based solutions.</p>
          </div>
        </div>
      </section>

      {/* Products/Services Section */}
      <section className="py-10 md:py-20 bg-gray-100">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 md:mb-12">Our Featured Products</h2>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full md:w-1/3">
              <h3 className="text-xl md:text-2xl font-bold mb-4">eCampuz Cloud</h3>
              <p>A comprehensive academic information system to manage your entire campus.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg w-full md:w-1/3">
              <h3 className="text-xl md:text-2xl font-bold mb-4">e-Learning</h3>
              <p>An integrated platform for online learning and course management.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg w-full md:w-1/3">
              <h3 className="text-xl md:text-2xl font-bold mb-4">e-Admissions</h3>
              <p>Streamline your student admission process with our online system.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-10 md:py-20">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Trusted by a Hundreds of Campuses</h2>
        </div>
        <div className="flex flex-wrap justify-center text-center">
          <div className="w-full md:w-1/2 p-4">
            <p className="italic">&quot;eCampuz has been instrumental in modernizing our academic administration. Their system is reliable and their support is top-notch.&quot;</p>
            <p className="mt-4 font-bold">- Rector, University of Indonesia</p>
          </div>
          <div className="w-full md:w-1/2 p-4">
            <p className="italic">&quot;The best solution for managing student data and academic activities. Highly recommended for any university looking to go digital.&quot;</p>
            <p className="mt-4 font-bold">- Head of IT, Gadjah Mada University</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
