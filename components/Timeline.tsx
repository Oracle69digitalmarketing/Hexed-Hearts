import React from 'react';
import { TIMELINE } from '../constants';

const Timeline: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <p className="text-center text-gray-400 mb-8 max-w-2xl mx-auto">
        A 2-week Gantt-style plan to guide the team step-by-step for an intensive hackathon production schedule.
      </p>
      <div className="overflow-x-auto">
        <div className="min-w-full divide-y divide-slate-700">
          {/* Header */}
          <div className="hidden md:grid md:grid-cols-12 gap-4 px-4 py-3 bg-slate-800 font-bold text-white rounded-t-lg">
            <div className="col-span-1">Day</div>
            <div className="col-span-2">Task</div>
            <div className="col-span-4">Subtasks / Notes</div>
            <div className="col-span-2">Tools / Stack</div>
            <div className="col-span-3">Deliverables</div>
          </div>
          
          {/* Rows */}
          <div className="divide-y divide-slate-800">
            {TIMELINE.map((item, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 hover:bg-slate-800/50 transition-colors duration-200">
                <div className="col-span-1 md:col-span-1 flex items-center">
                  <span className="md:hidden font-bold mr-2 text-purple-400">Day:</span>
                  <span className="font-mono text-lg font-bold text-purple-300 bg-slate-700 rounded-md px-3 py-1">{item.day}</span>
                </div>
                <div className="col-span-1 md:col-span-2 flex items-center">
                  <span className="md:hidden font-bold mr-2 text-purple-400">Task:</span>
                  <span className="font-semibold text-white">{item.task}</span>
                </div>
                <div className="col-span-1 md:col-span-4">
                  <span className="md:hidden font-bold mr-2 text-purple-400">Notes:</span>
                  <div className="text-sm text-gray-400" dangerouslySetInnerHTML={{ __html: item.subtasks }} />
                </div>
                <div className="col-span-1 md:col-span-2">
                  <span className="md:hidden font-bold mr-2 text-purple-400">Tools:</span>
                  <span className="text-sm text-gray-300">{item.tools}</span>
                </div>
                <div className="col-span-1 md:col-span-3">
                   <span className="md:hidden font-bold mr-2 text-purple-400">Deliverables:</span>
                  <span className="text-sm text-gray-300">{item.deliverables}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
