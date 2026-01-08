import React, { useState } from 'react';
import { Icons } from './Icons';
import { Content } from '../types';

interface ContactFormProps {
    t: Content;
}

const ContactForm: React.FC<ContactFormProps> = ({ t }) => {
    const [submitted, setSubmitted] = useState(false);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="bg-soft_teal/10 border border-soft_teal/30 rounded-xl p-8 text-center animate-fade-in-up">
                <div className="mx-auto w-12 h-12 bg-soft_teal/20 rounded-full flex items-center justify-center text-deep_teal mb-4">
                    <Icons.CheckCircle size={24} />
                </div>
                <h3 className="font-serif text-2xl text-deep_teal mb-2">{t.contact.form.successTitle}</h3>
                <p className="text-rich_black/70">{t.contact.form.successMsg}</p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-rich_black/80 mb-1">{t.contact.form.name}</label>
                <input required type="text" className="w-full p-3 rounded-lg border border-soft_teal/30 focus:border-deep_teal focus:ring-1 focus:ring-deep_teal outline-none bg-white" />
            </div>
            <div>
                <label className="block text-sm font-medium text-rich_black/80 mb-1">{t.contact.form.email}</label>
                <input required type="email" className="w-full p-3 rounded-lg border border-soft_teal/30 focus:border-deep_teal focus:ring-1 focus:ring-deep_teal outline-none bg-white" />
            </div>
            <div>
                <label className="block text-sm font-medium text-rich_black/80 mb-1">{t.contact.form.subject}</label>
                <div className="relative">
                    <select className="w-full p-3 rounded-lg border border-soft_teal/30 focus:border-deep_teal focus:ring-1 focus:ring-deep_teal outline-none bg-white appearance-none">
                        {t.contact.form.subjects.map((sub, i) => (
                            <option key={i} value={sub}>{sub}</option>
                        ))}
                    </select>
                    <Icons.ChevronDown className="absolute right-3 top-3.5 text-rich_black/40 pointer-events-none" size={16} />
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-rich_black/80 mb-1">{t.contact.form.message}</label>
                <textarea required rows={4} className="w-full p-3 rounded-lg border border-soft_teal/30 focus:border-deep_teal focus:ring-1 focus:ring-deep_teal outline-none bg-white resize-none"></textarea>
            </div>
            <button type="submit" className="w-full py-3 bg-deep_teal text-white rounded-lg font-medium hover:bg-deep_teal/90 transition-colors">
                {t.contact.form.submit}
            </button>
        </form>
    );
};

export default ContactForm;
