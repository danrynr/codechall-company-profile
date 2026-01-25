import React from 'react';
import Image from 'next/image';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white text-gray-800">
      <div className="py-10 md:py-20 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">About eCampuz</h1>
        <p className="text-lg md:text-xl text-gray-600">
          Your trusted partner in academic digital transformation.
        </p>
      </div>

      {/* Company History Section */}
      <section className="py-10 md:py-20">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Our History</h2>
          <p className="text-gray-600 mt-4">
            Since 2003, we have been committed to helping universities in Indonesia embrace the digital era.
          </p>
        </div>
        <div className="flex flex-wrap items-center">
          <div className="w-full md:w-1/2 p-4">
            <h3 className="text-xl md:text-2xl font-bold mb-2">The Beginning</h3>
            <p>
              eCampuz was founded with the mission to provide an integrated, efficient, and easy-to-use academic information system. We started with a small team of passionate developers and have grown into a leading provider in the country.
            </p>
          </div>
          <div className="w-full md:w-1/2 p-4">
            <Image src="/img/office-workspace_KV.jpg" alt="Our Office" width={800} height={600} className="rounded-lg shadow-lg"/>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-10 md:py-20 bg-gray-100">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 md:mb-12">Meet Our Team</h2>
          <p className="text-gray-600 mt-4">
           We have a solid team with experience in their respective fields to provide the best service.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {/* Team Member 1 */}
            <div className="w-full sm:w-1/2 md:w-1/4 p-4">
              <Image src="https://randomuser.me/api/portraits/men/11.jpg" alt="Team Member 1" width={100} height={100} className="w-32 h-32 rounded-full mx-auto mb-4"/>
              <h3 className="text-xl font-bold">Andi Wibowo</h3>
              <p className="text-gray-600">CEO & Founder</p>
            </div>
            {/* Team Member 2 */}
            <div className="w-full sm:w-1/2 md:w-1/4 p-4">
              <Image src="https://randomuser.me/api/portraits/women/22.jpg" alt="Team Member 2" width={100} height={100} className="w-32 h-32 rounded-full mx-auto mb-4"/>
              <h3 className="text-xl font-bold">Siti Aminah</h3>
              <p className="text-gray-600">Chief Technology Officer</p>
            </div>
            {/* Team Member 3 */}
            <div className="w-full sm:w-1/2 md:w-1/4 p-4">
              <Image src="https://randomuser.me/api/portraits/men/33.jpg" alt="Team Member 3" width={100} height={100} className="w-32 h-32 rounded-full mx-auto mb-4"/>
              <h3 className="text-xl font-bold">Budi Santoso</h3>
              <p className="text-gray-600">Head of Product</p>
            </div>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-10 md:py-20">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Our Work Culture</h2>
          <p className="text-gray-600 mt-4">
            We are committed to building a positive and productive work environment.
          </p>
        </div>
        <div className="flex flex-wrap justify-center text-center">
          <div className="w-full md:w-1/3 p-4">
            <h3 className="text-xl md:text-2xl font-bold mb-2">Integrity</h3>
            <p>We uphold honesty and transparency in all our interactions with clients and partners.</p>
          </div>
          <div className="w-full md:w-1/3 p-4">
            <h3 className="text-xl md:text-2xl font-bold mb-2">Teamwork</h3>
            <p>We encourage collaboration and mutual support to achieve our common goals.</p>
          </div>
          <div className="w-full md:w-1/3 p-4">
            <h3 className="text-xl md:text-2xl font-bold mb-2">Innovation</h3>
            <p>We continuously innovate to provide the best solutions for our clients&apos; needs.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;