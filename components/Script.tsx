import React from 'react';
import { SCENES } from '../constants';

const Script: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
      {SCENES.filter(scene => scene.dialogue.length > 0).map((scene) => (
        <div key={scene.id} className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
          <h3 className="text-xl font-bold text-purple-400 mb-4 border-b border-slate-700 pb-2">
            Scene {scene.id}: {scene.title}
          </h3>
          <div className="space-y-4">
            {scene.dialogue.map((line, index) => (
              <div key={index} className="flex">
                <p className="w-24 flex-shrink-0 font-semibold text-gray-300">
                  {line.character}:
                </p>
                <p className="text-gray-400 italic">"{line.line}"</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Script;
