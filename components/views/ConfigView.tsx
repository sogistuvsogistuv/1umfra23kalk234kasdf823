import React, { useState } from 'react';
import { Copy, Check, Terminal, FileCode, FileJson } from 'lucide-react';
import { CONFIG_JSON_TEMPLATE, LITELLM_START_SCRIPT, LITELLM_CONFIG_YAML } from '../../constants';

// Helper component for Code Block to avoid repetition
const CodeBlock = ({ title, code, icon: Icon }: { title: string, code: string, icon: any }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden shadow-lg flex flex-col min-h-0 flex-1">
        <div className="bg-slate-800 px-4 py-2 flex justify-between items-center border-b border-slate-700 shrink-0">
            <div className="flex items-center gap-2">
                <Icon size={16} className="text-team-accent"/>
                <span className="text-slate-400 text-sm font-mono">{title}</span>
            </div>
            <button 
                onClick={handleCopy}
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white transition-colors"
            >
                {copied ? <><Check size={14} className="text-green-400"/> Copied</> : <><Copy size={14}/> Copy Code</>}
            </button>
        </div>
        <div className="p-4 overflow-auto">
            <pre className="text-sm font-mono text-slate-300">
                <code>{code}</code>
            </pre>
        </div>
      </div>
  );
}

export const ConfigView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'continue' | 'litellm'>('continue');

  return (
    <div className="space-y-6 h-full flex flex-col animate-in fade-in duration-500 pb-2">
      <div className="flex justify-between items-start shrink-0">
        <div>
            <h3 className="text-2xl font-bold text-team-dark">Tooling Setup</h3>
            <p className="text-slate-600 mt-2">
                Verbindung zwischen IDE und Azure OpenAI herstellen.
            </p>
        </div>
        <div className="bg-slate-100 p-1 rounded-lg flex gap-1">
            <button 
                onClick={() => setActiveTab('continue')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'continue' ? 'bg-white text-team-blue shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
                Continue.dev
            </button>
            <button 
                onClick={() => setActiveTab('litellm')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'litellm' ? 'bg-white text-team-blue shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
                LiteLLM
            </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 flex flex-col gap-4">
        {activeTab === 'continue' ? (
            <CodeBlock title="config.json (Continue Plugin)" code={CONFIG_JSON_TEMPLATE} icon={FileJson} />
        ) : (
            <>
                <CodeBlock title="start.sh (Startup Script)" code={LITELLM_START_SCRIPT} icon={Terminal} />
                <CodeBlock title="config.yaml (Proxy Configuration)" code={LITELLM_CONFIG_YAML} icon={FileCode} />
            </>
        )}
      </div>

      <div className="shrink-0">
        {activeTab === 'continue' ? (
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg flex gap-4 items-start">
                <div className="text-2xl">💡</div>
                <div>
                    <h4 className="font-bold text-yellow-800">Pro-Tipp: System Prompt</h4>
                    <p className="text-yellow-700 text-sm">
                        Setze einen globalen System-Prompt in den Einstellungen, damit die KI weiß, dass wir 
                        <strong> Kotlin, Spring Boot 3 und Camunda</strong> nutzen. Das spart Kontext-Switches.
                    </p>
                </div>
            </div>
        ) : (
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg flex gap-4 items-start">
                <div className="text-2xl">ℹ️</div>
                <div>
                    <h4 className="font-bold text-blue-800">Warum Proxy?</h4>
                    <p className="text-blue-700 text-sm">
                        Der LiteLLM Proxy standardisiert die API-Calls. Für das Plugin sieht es aus wie OpenAI, im Hintergrund sprechen wir sicher mit Azure.
                        Die <code>config.yaml</code> steuert das Mapping.
                    </p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};