import React from 'react';
import { WORKSHOP_AGENDA } from '../constants';
import { AgendaItem } from '../types';

interface AgendaSidebarProps {
  currentStepIndex: number;
  onStepClick: (index: number) => void;
}

export const AgendaSidebar: React.FC<AgendaSidebarProps> = ({ currentStepIndex, onStepClick }) => {
  return (
    <div className="w-64 bg-team-dark text-white flex flex-col h-full shadow-xl z-10">
      <div className="p-6 border-b border-team-blue">
        <h1 className="text-xl font-bold tracking-tight">AI Coding<br/><span className="text-team-accent">Workshop</span></h1>
        <p className="text-sm text-slate-300 mt-1">Dev Enablement</p>
      </div>
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1">
          {WORKSHOP_AGENDA.map((item: AgendaItem, index: number) => {
            const Icon = item.icon;
            const isActive = index === currentStepIndex;
            const isPast = index < currentStepIndex;

            return (
              <li key={item.id}>
                <button
                  onClick={() => onStepClick(index)}
                  className={`w-full flex items-center px-6 py-3 text-left transition-colors duration-200 border-l-4 ${
                    isActive
                      ? 'bg-team-blue border-team-accent text-white'
                      : isPast
                      ? 'text-slate-400 border-transparent hover:bg-white/5'
                      : 'text-slate-400 border-transparent hover:bg-white/5'
                  }`}
                >
                  <Icon size={18} className={`mr-3 ${isActive ? 'text-team-accent' : 'text-slate-500'}`} />
                  <div>
                    <span className="block font-medium text-sm">{item.title}</span>
                    <span className="text-xs opacity-60">{item.durationMin} min</span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="p-4 bg-[#001f3d] text-xs text-slate-400 text-center">
        TEAM Entwicklungsteam
      </div>
    </div>
  );
};