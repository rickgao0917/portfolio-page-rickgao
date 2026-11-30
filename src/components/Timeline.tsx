import React from 'react';
import TimelineItem from './TimelineItem';
import { experienceData } from '../data/timelineData';

const Timeline = () => {
  return (
    <section className="py-24 sm:py-32 px-5 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 lg:gap-16">
        <h2 className="col-span-12 lg:col-span-3 text-xs uppercase tracking-[0.2em] text-gray-400 lg:pt-2">
          Experience
        </h2>

        <div className="col-span-12 lg:col-span-9 space-y-12 sm:space-y-14">
          {experienceData.map((item, index) => (
            <TimelineItem key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
