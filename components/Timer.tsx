import React from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface TimerProps {
  secondsLeft: number;
  isActive: boolean;
  onToggle: () => void;
  onReset: () => void;
}

export const Timer: React.FC<TimerProps> = ({ secondsLeft, isActive, onToggle, onReset }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isWarning = secondsLeft < 60 && secondsLeft > 0;
  const isFinished = secondsLeft === 0;

  return (
    <div className={`flex items-center gap-4 px-4 py-2 rounded-lg border shadow-sm transition-colors ${
      isFinished ? 'bg-red-100 border-red-300 text-red-800' : 
      isWarning ? 'bg-orange-100 border-orange-300 text-orange-800' : 
      'bg-white border-slate-200 text-slate-700'
    }`}>
      <div className="font-mono text-2xl font-bold w-20 text-center">
        {formatTime(secondsLeft)}
      </div>
      <div className="flex gap-2">
        <button onClick={onToggle} className="p-1 hover:bg-slate-100 rounded" title={isActive ? "Pause" : "Start"}>
          {isActive ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button onClick={onReset} className="p-1 hover:bg-slate-100 rounded" title="Reset">
          <RotateCcw size={18} />
        </button>
      </div>
    </div>
  );
};