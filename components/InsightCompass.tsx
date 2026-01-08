import React, { useState } from 'react';
import { Icons } from './Icons';
import { generateInsight, InsightResponse } from '../services/geminiService';
import { Content } from '../types';

interface InsightCompassProps {
    t: Content;
    lang: string;
}

const InsightCompass: React.FC<InsightCompassProps> = ({ t, lang }) => {
    const [input, setInput] = useState('');
    const [role, setRole] = useState<'Parent' | 'Educator'>('Parent');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<InsightResponse | null>(null);

    const handleGenerate = async () => {
        if (!input.trim()) return;
        setLoading(true);
        setResult(null);
        
        const data = await generateInsight(input, role, lang);
        
        setResult(data);
        setLoading(false);
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-soft_teal/30 overflow-hidden">
            <div className="bg-deep_teal p-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                    <Icons.Sparkles className="text-pale_peach" size={20} />
                    <h3 className="font-serif text-xl font-bold">{t.aiTool.title}</h3>
                </div>
                <p className="text-soft_teal text-sm md:text-base opacity-90">{t.aiTool.subtitle}</p>
            </div>

            <div className="p-6 md:p-8">
                <div className="flex gap-4 mb-6">
                    <button 
                        onClick={() => setRole('Parent')} 
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${role === 'Parent' ? 'bg-soft_teal/20 text-deep_teal' : 'bg-pale_blue text-rich_black/60'}`}
                    >
                        {t.aiTool.roleParent}
                    </button>
                    <button 
                        onClick={() => setRole('Educator')} 
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${role === 'Educator' ? 'bg-soft_teal/20 text-deep_teal' : 'bg-pale_blue text-rich_black/60'}`}
                    >
                        {t.aiTool.roleEducator}
                    </button>
                </div>

                <textarea 
                    value={input} 
                    onChange={(e) => setInput(e.target.value)} 
                    placeholder={t.aiTool.placeholder} 
                    className="w-full h-32 p-4 rounded-lg border border-soft_teal/30 focus:border-deep_teal focus:ring-1 focus:ring-deep_teal outline-none resize-none bg-pale_blue text-rich_black mb-4" 
                />

                <button 
                    onClick={handleGenerate} 
                    disabled={loading || !input.trim()} 
                    className="flex items-center justify-center gap-2 w-full py-3 bg-deep_teal hover:bg-deep_teal/90 text-white rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? <Icons.Loader2 className="animate-spin" size={20} /> : <Icons.Sparkles size={18} />}
                    {loading ? 'Thinking...' : t.aiTool.button}
                </button>

                {result && (
                    <div className="mt-8 animate-fade-in-up">
                        <div className="bg-pale_peach/30 rounded-xl p-6 border border-pale_peach space-y-6">
                            <div>
                                <h4 className="flex items-center gap-2 text-deep_teal font-serif font-bold mb-2">
                                    <Icons.Brain size={18} /> {t.aiTool.resultQuestion}
                                </h4>
                                <p className="text-rich_black text-lg font-medium">{result.question}</p>
                            </div>
                            <div>
                                <h4 className="flex items-center gap-2 text-deep_teal font-serif font-bold mb-2">
                                    <Icons.MessageSquare size={18} /> {t.aiTool.resultData}
                                </h4>
                                <ul className="space-y-2">
                                    {result.dataPoints.map((dp, i) => (
                                        <li key={i} className="flex items-start gap-2 text-rich_black/80">
                                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-soft_teal flex-shrink-0"></span>
                                            <span>{dp}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="pt-4 border-t border-terracotta/20">
                                <p className="text-rich_black/70 italic text-sm">
                                    <span className="font-bold text-terracotta">{t.aiTool.resultNote}: </span> 
                                    "{result.note}"
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default InsightCompass;
