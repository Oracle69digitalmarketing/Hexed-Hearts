import React from 'react';
import { STACK } from '../constants';

const Workflow: React.FC = () => {
  return (
    <div className="space-y-12 animate-fade-in">

      {/* Recommended Stack */}
      <section>
        <h3 className="text-2xl font-bold text-white mb-4">Recommended Stack</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-slate-800 border border-slate-700 rounded-lg">
            <thead className="bg-slate-900/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-purple-300 uppercase tracking-wider">Layer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-purple-300 uppercase tracking-wider">Tool / Resource</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-purple-300 uppercase tracking-wider">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {STACK.map((tool, index) => (
                <tr key={index} className="hover:bg-slate-700/50 transition-colors duration-200">
                  <td className="px-6 py-4 whitespace-nowrap font-semibold">{tool.layer}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{tool.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-400">{tool.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Production Workflow */}
      <section>
        <h3 className="text-2xl font-bold text-white mb-4">Production Workflow</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xl font-semibold text-purple-400 mb-3">Folder Structure</h4>
            <pre className="bg-slate-800 text-sm text-gray-300 p-4 rounded-md border border-slate-700 overflow-x-auto">
{`Hexed_Hearts/
│
├─ 01_Scripts/
│  └─ dialogue_script.txt
├─ 02_Storyboards/
│  └─ scene01-11_storyboard.pdf
├─ 03_Dreamina_Assets/
│  ├─ scene01.png
│  └─ ...
├─ 04_Voiceovers/
│  ├─ Mira_scene01.wav
│  └─ ...
├─ 05_CapCut_Project/
│  └─ Hexed_Hearts.capcut
├─ 06_Exports/
│  ├─ Hexed_Hearts_1080p.mp4
│  └─ Hexed_Hearts_9-16.mp4
└─ 07_References/
   └─ hackathon_guidelines.pdf`}
            </pre>
          </div>
          <div>
            <h4 className="text-xl font-semibold text-purple-400 mb-3">Step-by-Step Production Flow</h4>
            <ol className="list-decimal list-inside space-y-4 text-gray-300">
              <li>
                <strong className="text-white">Pre-production:</strong>
                <ul className="list-disc list-inside ml-4 mt-1 text-gray-400">
                  <li>Confirm narrative, scenes, dialogues, AI prompts.</li>
                  <li>Create folder structure and assign assets.</li>
                </ul>
              </li>
              <li>
                <strong className="text-white">Production:</strong>
                <ul className="list-disc list-inside ml-4 mt-1 text-gray-400">
                  <li>Generate visuals in Dreamina.</li>
                  <li>Record voiceovers in ElevenLabs.</li>
                  <li>Apply music and ambient sounds.</li>
                </ul>
              </li>
              <li>
                <strong className="text-white">Editing & Assembly (CapCut):</strong>
                <ul className="list-disc list-inside ml-4 mt-1 text-gray-400">
                  <li>Sync visuals with voiceovers.</li>
                  <li>Add transitions, magical effects, subtitles.</li>
                  <li>Review scene pacing and emotional tone.</li>
                </ul>
              </li>
              <li>
                <strong className="text-white">Export & Submission:</strong>
                <ul className="list-disc list-inside ml-4 mt-1 text-gray-400">
                  <li>Export multiple formats (16:9 and 9:16).</li>
                  <li>Test playback on multiple devices.</li>
                  <li>Prepare submission package and notes.</li>
                </ul>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Hackathon Submission Notes */}
      <section>
          <h3 className="text-2xl font-bold text-white mb-4">Hackathon Submission Notes</h3>
          <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>Include <strong className="text-purple-300">AI tool usage</strong> in description: Dreamina for visuals, ElevenLabs for voiceovers.</li>
                  <li>Submit <strong className="text-purple-300">multiple entries</strong> if possible (alternate scenes or music video).</li>
                  <li>Optimize <strong className="text-purple-300">thumbnail, title, description</strong> for visibility.</li>
                  <li>Share on social media to increase traction.</li>
              </ul>
          </div>
      </section>
    </div>
  );
};

export default Workflow;
