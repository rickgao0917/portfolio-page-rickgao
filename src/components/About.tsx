import React from 'react';

const About = () => {
  return (
    <section className="pt-24 sm:pt-32 px-5 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 lg:gap-16">
        <h2 className="col-span-12 lg:col-span-3 text-xs uppercase tracking-[0.2em] text-gray-400 lg:pt-2">
          Education
        </h2>

        <div className="col-span-12 lg:col-span-9">
          <div className="grid grid-cols-12 gap-x-6 gap-y-1">
            <p className="col-span-12 md:col-span-3 text-sm text-gray-400 md:pt-1">Aug. 2022 -</p>
            <div className="col-span-12 md:col-span-9">
              <h3 className="text-xl text-gray-900">Yale University</h3>
              <p className="mt-1 text-gray-600">
                B.S. in Computer Science
                <span className="text-gray-400"> · On leave</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
