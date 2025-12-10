import React, { useState } from 'react';
import { CheckCircle2, Circle, MessageSquare, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';

const TASKS = [
  {
    id: 1,
    title: "Unit Test generieren",
    desc: "Service Klasse markieren -> Prompt für JUnit 5 & Mockk nutzen.",
    prompt: "Erstelle eine JUnit 5 Testklasse für diesen Service. Nutze Mockk für alle Abhängigkeiten (every { ... } returns ...). Schreibe einen Test für den Erfolgsfall und einen für den Fehlerfall (Exception). Nutze AssertJ für die Überprüfung."
  },
  {
    id: 2,
    title: "Camunda Boilerplate",
    desc: "Erstelle einen External Task Client in Spring Boot.",
    prompt: "Implementiere einen Camunda External Task Worker in Spring Boot. Das Topic ist 'invoice-check'. Nutze die ExternalTaskService API, locke den Task für 10 Sekunden und committe ihn nach erfolgreicher Ausführung."
  },
  {
    id: 3,
    title: "Refactoring / Explain",
    desc: "Markiere Legacy Code. 'Explain this code' nutzen. Bugs finden.",
    prompt: "Analysiere diesen Code auf Clean Code Verstöße und potenzielle NullPointerExceptions. Erkläre mir, was die Business-Logik macht und schlage ein Refactoring in idiomatischem Kotlin vor."
  },
  {
    id: 4,
    title: "Fehler provozieren",
    desc: "Zeige Halluzinationen (z.B. falsche Imports/Libs).",
    prompt: "Schreibe Unit Tests für diesen Controller. (Hinweis: Ohne weitere Anweisung nutzt die KI oft Mockito statt Mockk oder vergisst @WebMvcTest. Prüfe die Imports!)"
  }
];

export const LiveCodingView: React.FC = () => {
  const [completed, setCompleted] = useState<number[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const toggleComplete = (id: number) => {
    setCompleted(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleExpand = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedId(prev => prev === id ? null : id);
  };

  const copyPrompt = (text: string, id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="h-full flex flex-col items-center justify-center animate-in zoom-in-95 duration-500">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-team-dark mb-2">It's Demo Time!</h3>
            <p className="text-xl text-slate-500">
                Switch jetzt in deine IDE. Nutze diese Checkliste als Leitfaden.
            </p>
        </div>

        <div className="space-y-4">
            {TASKS.map((task) => {
                const isDone = completed.includes(task.id);
                const isExpanded = expandedId === task.id;

                return (
                    <div 
                        key={task.id}
                        className={`w-full rounded-xl border-2 transition-all duration-300 overflow-hidden ${
                            isDone 
                            ? 'bg-green-50 border-green-200 shadow-none' 
                            : 'bg-white border-team-light shadow-lg hover:border-team-accent'
                        }`}
                    >
                        <div 
                            onClick={() => toggleComplete(task.id)}
                            className="flex items-start gap-4 p-6 cursor-pointer"
                        >
                            <div className={`mt-1 ${isDone ? 'text-green-500' : 'text-slate-300'}`}>
                                {isDone ? <CheckCircle2 size={28} /> : <Circle size={28} />}
                            </div>
                            <div className="flex-1">
                                <h4 className={`text-lg font-bold ${isDone ? 'text-green-800 line-through' : 'text-team-dark'}`}>
                                    {task.title}
                                </h4>
                                <p className={`${isDone ? 'text-green-700' : 'text-slate-600'}`}>
                                    {task.desc}
                                </p>
                            </div>
                            <button 
                                onClick={(e) => toggleExpand(task.id, e)}
                                className={`p-2 rounded-full transition-colors ${isExpanded ? 'bg-team-light text-team-blue' : 'text-slate-400 hover:bg-slate-100'}`}
                            >
                                {isExpanded ? <ChevronUp size={20} /> : <MessageSquare size={20} />}
                            </button>
                        </div>
                        
                        {isExpanded && (
                            <div className="bg-slate-800 p-4 mx-6 mb-6 rounded-lg animate-in slide-in-from-top-2 duration-200">
                                <div className="flex justify-between items-start gap-4">
                                    <div className="text-sm font-mono text-slate-300 italic">
                                        "{task.prompt}"
                                    </div>
                                    <button 
                                        onClick={(e) => copyPrompt(task.prompt, task.id, e)}
                                        className="text-slate-400 hover:text-white transition-colors"
                                        title="Copy Prompt"
                                    >
                                        {copiedId === task.id ? <Check size={16} className="text-green-400"/> : <Copy size={16} />}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )
            })}
        </div>
      </div>
    </div>
  );
};