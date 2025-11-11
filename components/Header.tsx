import React from 'react';
import { View } from '../types';

interface HeaderProps {
    currentView: View;
}

const Header: React.FC<HeaderProps> = ({ currentView }) => {
    return (
        <header className="hidden md:block bg-slate-900/70 backdrop-blur-sm p-4 border-b border-slate-700/50">
            <h2 className="text-2xl font-bold text-white tracking-wide">{currentView}</h2>
        </header>
    );
};

export default Header;
