import React from 'react';
import { TimelineItem as TimelineItemType } from '../types/timeline';

interface TimelineItemProps {
  item: TimelineItemType;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ item }) => {
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-1">
      <p className="col-span-12 md:col-span-3 text-sm text-gray-400 md:pt-1">{item.period}</p>
      <div className="col-span-12 md:col-span-9">
        <h3 className="text-xl text-gray-900">{item.title}</h3>
        <p className="mt-1 text-gray-600">
          {item.company}
          {item.location && <span className="text-gray-400"> · {item.location}</span>}
        </p>
        <p className="mt-3 text-sm text-gray-500 leading-relaxed max-w-2xl">{item.description}</p>
      </div>
    </div>
  );
};

export default TimelineItem;
