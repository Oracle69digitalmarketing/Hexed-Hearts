import React from 'react';
import { CHARACTERS, NARRATIVE_ARC, SCENES } from '../constants';
import { Act } from '../types';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Project Overview</h2>
        <p className="text-lg text-gray-400">A tragic love triangle unfolds between Eli, Mira, and Liora. Liora, a witch, manipulates Eli, threatening the couple’s bond. Mira must navigate magic, deception, and sacrifice to save Eli, culminating in a climactic choice between love and freedom.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Scenes" value={SCENES.length.toString()} icon="film" />
        <StatCard title="Characters" value={CHARACTERS.length.toString()} icon="users" />
        <StatCard title="Acts" value={NARRATIVE_ARC.length.toString()} icon="book" />
        <StatCard title="Themes" value="3" description="Obsession, Free Will, Sacrifice" icon="sparkles" />
      </div>

      <div>
        <h3 className="text-2xl font-bold text-white mb-4">Narrative Arc</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {NARRATIVE_ARC.map((act) => (
            <ActCard key={act.title} act={act} />
          ))}
        </div>
      </div>
      
      <div>
        <h3 className="text-2xl font-bold text-white mb-4">Main Characters</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CHARACTERS.map(character => (
            <div key={character.name} className="bg-slate-800 p-6 rounded-lg border border-slate-700 hover:border-purple-500 transition-colors duration-300">
                <h4 className="text-xl font-bold text-purple-400">{character.name}</h4>
                <p className="text-gray-400 mt-2">{character.description}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

interface StatCardProps {
    title: string;
    value: string;
    description?: string;
    icon: 'film' | 'users' | 'book' | 'sparkles';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, description, icon }) => {
    const icons = {
        film: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>,
        users: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.975 5.975 0 0112 13a5.975 5.975 0 013 1.003m-3-1.003A4.002 4.002 0 0112 4.354v5.292m0 0a4 4 0 100-5.292m0 5.292a4 4 0 110-5.292"></path></svg>,
        book: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>,
        sparkles: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414l-2.293 2.293m0-4.001l2.293-2.293a1 1 0 011.414 0l2.293 2.293m-4.001 0l2.293 2.293a1 1 0 010 1.414l-2.293 2.293M19 12l2.293 2.293a1 1 0 010 1.414l-2.293 2.293m0-4.001l2.293-2.293a1 1 0 011.414 0l2.293 2.293m-4.001 0l2.293 2.293a1 1 0 010 1.414l-2.293 2.293"></path></svg>,
    };
    return (
        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 flex items-center space-x-4">
            <div className="text-purple-400">{icons[icon]}</div>
            <div>
                <p className="text-sm text-gray-400">{title}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
                {description && <p className="text-xs text-gray-500">{description}</p>}
            </div>
        </div>
    );
};

const ActCard: React.FC<{act: Act}> = ({ act }) => {
    return (
        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 hover:border-purple-500 transition-colors duration-300">
            <h4 className="font-bold text-purple-400 text-lg mb-3">{act.title}</h4>
            <ul className="space-y-2 list-disc list-inside text-gray-400 text-sm">
                {act.points.map((point, index) => (
                    <li key={index}>{point}</li>
                ))}
            </ul>
        </div>
    );
}


export default Dashboard;
