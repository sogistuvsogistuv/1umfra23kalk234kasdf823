import React, { useState, useEffect } from 'react';
import { AgendaSidebar } from './components/AgendaSidebar';
import { Timer } from './components/Timer';
import { WORKSHOP_AGENDA } from './constants';
import { StepType } from './types';

// Views
import { IntroView } from './components/views/IntroView';
import { InfraView } from './components/views/InfraView';
import { ConfigView } from './components/views/ConfigView';
import { PromptsView } from './components/views/PromptsView';
import { LiveCodingView } from './components/views/LiveCodingView';
import { LimitsView } from './components/views/LimitsView';
import { WrapupView } from './components/views/WrapupView';
import { ToolingCompareView } from './components/views/ToolingCompareView';

const App: React.FC = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  
  // Timer State: persist seconds left for each step ID
  const [timers, setTimers] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    WORKSHOP_AGENDA.forEach(item => {
      initial[item.id] = item.durationMin * 60;
    });
    return initial;
  });
  
  // Timer running state
  const [isTimerActive, setIsTimerActive] = useState(false);

  const currentStep = WORKSHOP_AGENDA[currentStepIndex];

  // Timer Tick Effect
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isTimerActive) {
      interval = setInterval(() => {
        setTimers(prev => {
          const currentId = WORKSHOP_AGENDA[currentStepIndex].id;
          if (prev[currentId] <= 0) return prev;
          return { ...prev, [currentId]: prev[currentId] - 1 };
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, currentStepIndex]);

  // Navigation Handler (wraps index setting to also auto-start timer)
  const handleStepChange = (index: number) => {
    setCurrentStepIndex(index);
    setIsTimerActive(true); // Auto-start as requested
  };

  // Timer Controls
  const handleToggleTimer = () => setIsTimerActive(!isTimerActive);
  
  const handleResetTimer = () => {
    const currentId = currentStep.id;
    const defaultSeconds = currentStep.durationMin * 60;
    setTimers(prev => ({ ...prev, [currentId]: defaultSeconds }));
    setIsTimerActive(false);
  };

  const renderContent = () => {
    switch (currentStep.type) {
      case StepType.INTRO: return <IntroView />;
      case StepType.INFRA: return <InfraView />;
      case StepType.TOOLING_COMPARE: return <ToolingCompareView />;
      case StepType.CONFIG: return <ConfigView />;
      case StepType.PROMPTS: return <PromptsView />;
      case StepType.LIVE_CODING: return <LiveCodingView />;
      case StepType.LIMITS: return <LimitsView />;
      case StepType.WRAPUP: return <WrapupView />;
      default: return <div>Select a step</div>;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      <AgendaSidebar 
        currentStepIndex={currentStepIndex} 
        onStepClick={handleStepChange} 
      />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex justify-between items-center px-8 shadow-sm z-10">
          <h2 className="text-xl font-bold text-team-dark flex items-center gap-2">
            <span className="text-team-accent px-2 py-1 bg-blue-50 rounded text-sm uppercase tracking-wider">
                Step {currentStepIndex + 1}
            </span> 
            {currentStep.title}
          </h2>
          <Timer 
            secondsLeft={timers[currentStep.id]} 
            isActive={isTimerActive}
            onToggle={handleToggleTimer}
            onReset={handleResetTimer}
          />
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 relative">
           <div className="max-w-6xl mx-auto h-full">
            {renderContent()}
           </div>
        </div>

        {/* Footer Navigation */}
        <div className="h-14 bg-white border-t border-slate-200 flex justify-between items-center px-8">
            <button 
                onClick={() => handleStepChange(Math.max(0, currentStepIndex - 1))}
                disabled={currentStepIndex === 0}
                className="text-slate-500 hover:text-team-blue disabled:opacity-30 font-medium px-4 py-2"
            >
                ← Zurück
            </button>

            <div className="flex gap-1">
                {WORKSHOP_AGENDA.map((_, idx) => (
                    <div 
                        key={idx} 
                        className={`w-2 h-2 rounded-full transition-colors ${
                            idx === currentStepIndex ? 'bg-team-accent' : 'bg-slate-200'
                        }`}
                    />
                ))}
            </div>

            <button 
                onClick={() => handleStepChange(Math.min(WORKSHOP_AGENDA.length - 1, currentStepIndex + 1))}
                disabled={currentStepIndex === WORKSHOP_AGENDA.length - 1}
                className="bg-team-blue text-white hover:bg-team-dark disabled:opacity-50 disabled:bg-slate-300 font-medium px-6 py-2 rounded-lg transition-colors shadow-sm"
            >
                Weiter →
            </button>
        </div>
      </main>
    </div>
  );
};

export default App;