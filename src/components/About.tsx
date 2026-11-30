import React from 'react';

const About = () => {
  return (
    <section className="pt-24 sm:pt-32 px-5 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 lg:gap-16">
        <h2 className="col-span-12 lg:col-span-3 text-xs uppercase tracking-[0.2em] text-gray-400 lg:pt-2">
          Education
        </h2>

        <div className="col-span-12 lg:col-span-9">
          <p className="text-2xl md:text-3xl font-light text-gray-900">Yale University</p>
          <p className="mt-2 text-gray-600">B.S. in Computer Science, on leave</p>
          <p className="mt-1 text-sm text-gray-400">Aug. 2022 - </p>
        </div>
      </div>
    </section>
  );
};

export default About;
