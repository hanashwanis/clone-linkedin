
import React, { useState } from 'react';
import { getCareerAdvice, generateNetworkingMessage } from '../services/geminiService';

interface CareerAIPanelProps {
  onClose: () => void;
}

const CareerAIPanel: React.FC<CareerAIPanelProps> = ({ onClose }) => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'advice' | 'network'>('advice');
  
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');

  const handleAction = async () => {
    setLoading(true);
    setResult(null);
    if (mode === 'advice') {
      const advice = await getCareerAdvice(query);
      setResult(advice);
    } else {
      const message = await generateNetworkingMessage(role, company);
      setResult(message);
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[60] flex justify-end">
      <div 
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-left"
        style={{ animation: 'slideIn 0.3s ease-out' }}
      >
        <div className="p-4 border-b flex justify-between items-center bg-blue-700 text-white">
          <div className="flex items-center gap-2">
            <i className="fas fa-robot text-xl"></i>
            <h2 className="text-lg font-bold">AI Career Assistant</h2>
          </div>
          <button onClick={onClose} className="hover:bg-blue-800 p-2 rounded-full transition-colors">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <div className="flex p-2 bg-gray-100">
           <button 
            onClick={() => {setMode('advice'); setResult(null);}}
            className={`flex-1 py-2 text-sm font-bold rounded ${mode === 'advice' ? 'bg-white shadow text-blue-700' : 'text-gray-500'}`}
           >
             Career Advice
           </button>
           <button 
            onClick={() => {setMode('network'); setResult(null);}}
            className={`flex-1 py-2 text-sm font-bold rounded ${mode === 'network' ? 'bg-white shadow text-blue-700' : 'text-gray-500'}`}
           >
             Network Crafter
           </button>
        </div>

        <div className="flex-grow overflow-y-auto p-4 flex flex-col gap-4">
          {mode === 'advice' ? (
            <>
              <p className="text-sm text-gray-600">Ask for advice on interviews, salary negotiation, or skill building.</p>
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. How do I answer 'What is your greatest weakness'?"
                className="w-full border rounded-lg p-3 min-h-[120px] text-sm focus:ring-1 focus:ring-blue-600"
              />
            </>
          ) : (
            <>
              <p className="text-sm text-gray-600">Generate a professional connection request for a specific role.</p>
              <div className="flex flex-col gap-2">
                <input 
                  type="text" 
                  placeholder="Target Job Role" 
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full border rounded p-2 text-sm"
                />
                <input 
                  type="text" 
                  placeholder="Target Company" 
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full border rounded p-2 text-sm"
                />
              </div>
            </>
          )}

          <button 
            onClick={handleAction}
            disabled={loading || (mode === 'advice' ? !query : (!role || !company))}
            className={`w-full py-3 rounded-full font-bold transition-all ${
              loading ? 'bg-gray-100 text-gray-400' : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {loading ? <i className="fas fa-spinner fa-spin mr-2"></i> : null}
            {mode === 'advice' ? 'Get Advice' : 'Generate Message'}
          </button>

          {result && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Generated Result</span>
                <button 
                  onClick={() => navigator.clipboard.writeText(result)}
                  className="text-xs text-blue-600 hover:underline flex items-center gap-1"
                >
                  <i className="far fa-copy"></i> Copy
                </button>
              </div>
              <div className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
                {result}
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t text-[10px] text-gray-400 text-center">
          Powered by Gemini AI • Always verify career advice with professional sources.
        </div>
      </div>
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default CareerAIPanel;
