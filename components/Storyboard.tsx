import React from 'react';
import { SCENES } from '../constants';
import { Scene } from '../types';

const SceneCard: React.FC<{ scene: Scene }> = ({ scene }) => (
  <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 shadow-lg hover:shadow-purple-500/20">
    <div className="p-6">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-white">
            Scene {scene.id}: {scene.title}
          </h3>
          <span className="text-sm font-mono bg-purple-900/50 text-purple-300 px-2 py-1 rounded-md">{scene.duration}</span>
        </div>
        <div className="text-4xl font-black text-slate-700">{scene.id}</div>
      </div>
      <div className="mt-4 space-y-4">
        <div>
          <h4 className="text-sm font-semibold text-gray-400">Visuals / AI Assets</h4>
          <p className="text-gray-300">{scene.visuals}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-400">Audio / Notes</h4>
          <p className="text-gray-300">{scene.audio}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-400">Transitions / Effects</h4>
          <p className="text-gray-300">{scene.transitions}</p>
        </div>
      </div>
    </div>
    <div className="bg-black/20 p-4 mt-4">
        <p className="text-xs font-semibold text-purple-300 mb-2">Dreamina Visual Prompt</p>
        <p className="font-mono text-sm text-gray-300 bg-slate-900 p-3 rounded-md">"{scene.dreaminaPrompt}"</p>
    </div>
  </div>
);

const Storyboard: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
        {SCENES.map((scene) => (
          <SceneCard key={scene.id} scene={scene} />
        ))}
      </div>
    </div>
  );
};

export default Storyboard;
