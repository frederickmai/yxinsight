import React from 'react';
import { Icons } from './Icons';
import { LANGUAGES } from '../constants';
import { LanguageCode } from '../types';

interface LanguageSwitcherProps {
    currentLang: LanguageCode;
    setLang: (lang: LanguageCode) => void;
    isOpen: boolean;
    toggle: () => void;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ currentLang, setLang, isOpen, toggle }) => {
    return (
        <div className="relative">
            <button onClick={toggle} className="flex items-center gap-2 px-3 py-2 rounded-full bg-pale_blue hover:bg-soft_teal/20 text-rich_black transition-colors">
                <Icons.Globe size={18} />
                <span className="text-sm font-medium">{LANGUAGES.find(l => l.code === currentLang)?.label}</span>
                <Icons.ChevronDown size={14} />
            </button>
            {isOpen && (
                <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-lg shadow-xl border border-pale_blue py-1 z-50">
                    {LANGUAGES.map((lang) => (
                        <button 
                            key={lang.code} 
                            onClick={() => { setLang(lang.code); toggle(); }} 
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-pale_blue transition-colors ${currentLang === lang.code ? 'text-deep_teal font-bold bg-pale_blue' : 'text-rich_black/70'}`}
                        >
                            {lang.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default LanguageSwitcher;
